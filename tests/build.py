from pathlib import Path
import base64
p=Path('tests/demo.html').read_text()
if Path('tests/specimen.png').exists():
 p=p.replace('id="specimen"','id="specimen" href="data:image/png;base64,'+base64.b64encode(Path('tests/specimen.png').read_bytes()).decode()+'"')
for src in ('Infestation/colony.js','tests/launch.js'):
 p+='<script>\n'+Path(src).read_text()+'\n</script>'
Path('Infestation-Demo.html').write_text(p+'</body></html>')
