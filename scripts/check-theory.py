#!/usr/bin/env python3
"""Verify complete source coverage, statement crops and every navigation target."""
import hashlib
import json
import re
from pathlib import Path
import fitz

root=Path(__file__).resolve().parents[1]
data=json.loads((root/'data/theory.json').read_text())
cards={c['id']:c for c in data['cards']}
assert len(cards)==len(data['cards'])==172
assert sum(c['kind']=='definition' for c in cards.values())==66
assert len(data['docs']['program']['sections'])==20
assert len(data['docs']['tickets']['sections'])==32
total_links=0
for key,meta in data['docs'].items():
    path=root/meta['file'].removeprefix('./')
    assert hashlib.sha256(path.read_bytes()).hexdigest()==meta['sha256']
    doc=fitz.open(path)
    assert len(doc)==meta['pages']==len(meta['pageIndex'])
    for page_number,p in enumerate(meta['pageIndex'],1):
        source=doc[page_number-1]
        assert abs(source.rect.width-p['width'])<.02 and abs(source.rect.height-p['height'])<.02
        for link in p['links']:
            total_links+=1
            x0,y0,x1,y1=link['rect']
            assert 0<=x0<x1<=p['width']+1 and 0<=y0<y1<=p['height']+1,(key,page_number,link)
            if 'claim' in link:
                assert link['claim'] in cards
                c=cards[link['claim']]
                assert c['locations'].get(key) or c['locations'].get('program') or c['locations'].get('tickets')
            if 'doc' in link:assert 1<=link['page']<=data['docs'][link['doc']]['pages']
        for anchor in p['claims']:assert anchor['id'] in cards
    for i,s in enumerate(meta['sections']):
        assert 1<=s['start']<=s['end']<=len(doc)
        if i:assert s['start']==meta['sections'][i-1]['end']+1
        assert all(cid in cards for cid in s['claimIds']+s['references'])
        assert all(1<=n<=20 for n in s['programIds'])
    assert meta['sections'][-1]['end']==len(doc)
for card in cards.values():
    assert card['segments'] and card['title'] and 'Доказательство' not in card['text']
    assert not re.fullmatch(r'(Определение|Теорема|Следствие|Лемма|Утверждение) [\d.]+',card['title']),card['id']
    meta=data['docs'][card['answerDoc']]
    for seg in card['segments']:
        assert 1<=seg['page']<=meta['pages']
        p=meta['pageIndex'][seg['page']-1]
        x0,y0,x1,y1=seg['rect']
        assert 0<=x0<x1<=p['width'] and 0<=y0<y1<=p['height']
    for key,locations in card['locations'].items():
        for loc in locations:
            s=next(s for s in data['docs'][key]['sections'] if s['id']==loc['section'])
            assert s['start']<=loc['page']<=s['end']
            assert any(a['id']==card['id'] for a in data['docs'][key]['pageIndex'][loc['page']-1]['claims'])
assert data['docs']['book']['sections'][0]['start']==8
assert data['docs']['book']['pageIndex'][28]['printedPage']==28
assert cards['definition-15-6']['title']=='Допустимая кривая'
assert 'логарифм' in cards['corollary-15-5']['title']
assert cards['definition-3-1']['title']=='Связное множество'
assert cards['definition-14-1']['title']=='Мероморфная функция'
assert cards['theorem-11-2']['locations']['program'][0]['section']==8
assert cards['theorem-11-2']['locations']['tickets'][0]['section']==17
corrected=json.loads((root/'data/theory-corrected.json').read_text())
meta=corrected['doc']
path=root/meta['file'].removeprefix('./')
assert hashlib.sha256(path.read_bytes()).hexdigest()==meta['sha256']
doc=fitz.open(path)
assert len(doc)==meta['pages']==len(meta['pageIndex'])==138
assert len(meta['sections'])==32
assert [s['start'] for s in meta['sections']]==[entry[2] for entry in doc.get_toc()]
assert meta['sections'][0]['start']==3 and meta['sections'][-1]['end']==len(doc)
for i,s in enumerate(meta['sections'],1):
    assert s['id']==i
    assert doc[s['start']-1].get_text().startswith(f'Билет {i}.')
    expected_end=meta['sections'][i]['start']-1 if i<32 else len(doc)
    assert s['end']==expected_end
    assert all(p['section']==i for p in meta['pageIndex'][s['start']-1:s['end']])
    assert all(cid in corrected['answers'] for cid in s['claimIds'])
for page,entry in zip(doc,meta['pageIndex'],strict=True):
    assert entry['text']
    for source,link in zip(page.get_links(),entry['links'],strict=True):
        x0,y0,x1,y1=link['rect']
        assert 0<=x0<x1<=entry['width'] and 0<=y0<y1<=entry['height']
        assert link['doc']=='corrected' and link['page']==source['page']+1
        assert 0<=link['y']<=meta['pageIndex'][source['page']]['height']
        assert abs(link['y']-(doc[source['page']].rect.height-source['to'].y))<.01
assert len(corrected['answers'])==171
for cid,answer in corrected['answers'].items():
    assert cid in cards and answer['segments'] and answer['locations']
    for seg in answer['segments']:
        p=meta['pageIndex'][seg['page']-1]
        x0,y0,x1,y1=seg['rect']
        assert 0<=x0<x1<=p['width'] and 0<=y0<y1<=p['height']
    for loc in answer['locations']:
        p=meta['pageIndex'][loc['page']-1]
        assert p['section']==loc['section'] and any(c['id']==cid for c in p['claims'])
print(f'Theory source OK: 20 topics, 32 tickets, 25 book chapters, 405 PDF pages, 172 statement cards, {total_links} valid links')
print('Corrected edition OK: 32 tickets, 138 PDF pages, 171 statement cards, all PDF links preserved')

for mode, sections, count, filename in [
    ('topics2026', 37, 156, 'tfkp-topics-2026.pdf'),
    ('tickets2026', 32, 158, 'tfkp-tickets-2026.pdf'),
    ('topics2027', 37, 170, 'tfkp-topics-2027.pdf'),
    ('tickets2027', 32, 168, 'tfkp-tickets-2027.pdf'),
]:
    edition=json.loads((root/f'data/theory-{mode}.json').read_text())
    meta=edition['doc']
    path=root/'sources'/filename
    with fitz.open(path) as doc:
        assert meta['file']=='./sources/'+filename
        assert hashlib.sha256(path.read_bytes()).hexdigest()==meta['sha256']
        assert len(doc)==meta['pages']==len(meta['pageIndex'])==count
        assert len(meta['sections'])==sections and len(edition['answers'])==171
        toc=doc.get_toc()[-sections:]
        assert [s['start'] for s in meta['sections']]==[entry[2] for entry in toc]
        assert meta['sections'][-1]['end']==count
        for i,s in enumerate(meta['sections'],1):
            assert s['id']==i
            assert s['extra']==(max(0,i-34) if mode.startswith('topics') else 0)
            assert s['end']==(toc[i][2]-1 if i<sections else count)
            assert all(p['section']==i for p in meta['pageIndex'][s['start']-1:s['end']])
            assert all(any(loc['section']==i for loc in edition['answers'][cid]) for cid in s['claimIds'])
        for page,entry in zip(doc,meta['pageIndex'],strict=True):
            for original,link in zip(page.get_links(),entry['links'],strict=True):
                x0,y0,x1,y1=link['rect']
                assert 0<=x0<x1<=entry['width'] and 0<=y0<y1<=entry['height']
                assert link['doc']==mode and link['page']==original['page']+1
                assert abs(link['y']-max(0,doc[original['page']].rect.height-original['to'].y if original.get('nameddest') else original['to'].y))<.011
        for cid,locations in edition['answers'].items():
            assert cid in cards and locations
            for loc in locations:
                page=meta['pageIndex'][loc['page']-1]
                assert page['section']==loc['section'] and any(c['id']==cid for c in page['claims'])
                assert loc['segments'] and loc['segments'][0]['page']==loc['page']
                for seg in loc['segments']:
                    p=meta['pageIndex'][seg['page']-1]
                    x0,y0,x1,y1=seg['rect']
                    assert 0<=x0<x1<=p['width'] and 0<=y0<y1<=p['height']
        if mode.startswith('tickets'):
            assert set(n for s in meta['sections'] for n in s['programIds'])==set(range(1,35))
            assert meta['sections'][12]['programIds']==[13,34]
    print(f'{mode} OK: {sections} sections, {count} PDF pages, 171 statement cards, all PDF links preserved')
