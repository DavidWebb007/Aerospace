"""Maintainer-only v0.1.0 empty-base packaging. Uses the standard library."""
from pathlib import Path,PurePosixPath
from hashlib import sha256
from zipfile import ZipFile,ZipInfo
import json,stat,re,tempfile
root=Path(__file__).resolve().parents[1]
out=root.parent/'handover'
out.mkdir(exist_ok=True)
def sha(data):return sha256(data).hexdigest()
def safe(path):
 return all(re.fullmatch(r'[a-zA-Z0-9_.\[\]-]+',part) and part not in ('.','..') and not part.startswith('.env') for part in path.split('/'))
def digest(d):
 return sha(b''.join(name.encode()+b'\0'+sha(d[name]).encode()+b'\n' for name in sorted(d)))
def encode(data):return (json.dumps(data,indent=2)+'\n').encode()
def info(d):
 return [dict(path=p,bytes=len(d[p]),sha256=sha(d[p])) for p in sorted(d)]
def package(name,records):
 path=out/('ILAE-v0.1.0-'+name+'.zip')
 with ZipFile(path,'w') as z:
  for p,v in sorted(records.items()):
   assert safe(p),p
   zi=ZipInfo(p,(2026,12,19,0,0,0))
   zi.external_attr=0o100644<<16
   zi.create_system=3
   z.writestr(zi,v)
 with ZipFile(path) as z:
  assert z.testzip() is None
  assert len({f.casefold() for f in z.namelist()})==len(records)==len(z.namelist())
  for item in z.infolist():
   assert safe(item.filename) and stat.S_ISREG(item.external_attr>>16)
   assert z.read(item)==records[item.filename]
 return dict(name=path.name,bytes=path.stat().st_size,sha256=sha(path.read_bytes()),entries=len(records))
exclude={'.git','.astro','evidence','node_modules','review','dist','.cache'}
payload={}
for f in root.iterdir():
 if f.name in exclude or f.name=='RELEASE.json':continue
 assert f.name in ['docs','scripts','public','tests','src','.github'] or f.is_file()
 for file in ([f] if f.is_file() else f.rglob('*')):
  assert not file.is_symlink()
  if file.is_file():
   name=file.relative_to(root).as_posix()
   assert safe(name) and file.suffix in ['','.css','.astro','.mjs','.ts','.js','.json','.md','.py','.svg','.txt','.html','.pdf','.png','.yml'],name
   payload[name]=file.read_bytes()
assert all(k in payload for k in ['package.json','package-lock.json','.github/workflows/release.yml','.node-version','.gitattributes','.gitignore','public/_headers','src/content/section.svg','docs/MASTER_PROJECT_SPECIFICATION.md'])
assert sha(payload['docs/MASTER_PROJECT_SPECIFICATION.md'])=='59c961b85644e6a3cf12702d4d8c05b18e2bc9e411a6f89939aedb20468ec848'
assert json.loads(payload['approvals.json'])==[]
rule='SHA-256 of concatenated UTF-8 relative POSIX path, NUL, lowercase SHA-256 hex of exact bytes, LF per file sorted by ASCII path. Empty stream for empty base.'
common=dict(schemaVersion=1,base='empty',baseDigest=digest({}),version='0.1.0',algorithm=rule,migrations=[],removed=[],modified=[],renamed=[])
payload['RELEASE.json']=encode(dict(**common,exclusion='RELEASE.json excludes itself. Complete digest in CHANGESET.json.',payloadDigest=digest(payload),files=info(payload)))
changes=dict(**common,targetDigest=digest(payload),added=info(payload))
delta={'overlay/'+p:v for p,v in payload.items()}
delta.update({'CHANGESET.json':encode(changes),'DELETE.txt':b'# Zero removals\n','RENAME.csv':b'from,to\n','APPLY.md':b'# Apply v0.1.0 to an empty project only\n\nZero removals and zero renames. Upload only the contents of overlay. Preserve paths including hidden files. Compare CHANGESET.json against the full project. Leave this metadata out of the repository. Do not overwrite independent work.\n\n'+payload['UPDATE.md']+b'\n'+payload['INSTALL.md']+b'\n'+payload['ROLLBACK.md']})
a,b=package('full',payload),package('changes',delta)
with tempfile.TemporaryDirectory() as tmp:
 dest=Path(tmp)
 for item in [a,b]:
  with ZipFile(out/item['name']) as z:z.extractall(dest/item['name'])
 full=dest/a['name']
 overlay=dest/b['name']/'overlay'
 assert (full/'package.json').is_file() and (overlay/'package.json').is_file()
 def tree(p):return {f.relative_to(p).as_posix():f.read_bytes() for f in p.rglob('*') if f.is_file()}
 assert tree(full)==tree(overlay)==payload
 assert info(tree(overlay))==changes['added']
receipt=dict(**common,targetDigest=digest(payload),packages=[a,b],equal=True)
(out/'ILAE-transfer.html').write_text(payload['scripts/transfer.html'].decode().replace('/*HASHES*/{}',json.dumps({p['sha256']:p['entries'] for p in [a,b]})))
(out/'ILAE-v0.1.0-receipt.json').write_bytes(encode(receipt))
for f in ['INSTALL.md','docs/TEST_REPORT.md','evidence/ILAE-private-review.html']:
 (out/Path(f).name).write_bytes((root/f).read_bytes())
print(json.dumps(receipt,indent=2))
