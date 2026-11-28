"""Regenerate the checked-in WOFF2 subsets with fonttools[woff]==4.61.1, brotli==1.2.1, zopfli==0.4.3.

Full originals remain the fallback for characters outside the subset. Derived
fonts use new internal names because the original OFL reserves the name Source.
No font tool runs in the normal application build.
"""
import hashlib
import json
from pathlib import Path
from fontTools import subset
from fontTools.ttLib import TTFont

ROOT = Path(__file__).resolve().parent.parent
RANGES = 'U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0300-036F,U+2000-206F,U+2074,U+20AC,U+2122,U+2190-21FF,U+2212,U+2215,U+FEFF,U+FFFD'
unicodes = subset.parse_unicodes(RANGES.replace('U+', ''))
previous = json.loads((ROOT / 'scripts/font-subsets.json').read_text()) if (ROOT / 'scripts/font-subsets.json').exists() else {}
manifest = {}
faces = []
for family, styles in [('Sans3', ['Regular', 'Semibold', 'Bold']), ('Serif4', ['Regular', 'Semibold', 'It'])]:
    for style in styles:
        original = f'Source{family}-{style}.otf.woff2'
        font = TTFont(ROOT / 'public/fonts' / original, recalcTimestamp=False)
        before = {cp: font['hmtx'][glyph] for cp, glyph in font.getBestCmap().items() if cp in unicodes}
        options = subset.Options()
        options.flavor = 'woff2'
        options.recalc_timestamp = False
        options.name_IDs = ['*']
        options.name_legacy = True
        options.name_languages = ['*']
        subsetter = subset.Subsetter(options=options)
        subsetter.populate(unicodes=unicodes)
        subsetter.subset(font)
        renamed = 'OE Reading Sans' if family == 'Sans3' else 'OE Reading Serif'
        postscript = renamed.replace(' ', '') + '-' + style
        replacements = {1: renamed, 2: style, 3: postscript + '-Latin', 4: renamed + ' ' + style,
                        6: postscript, 16: renamed, 17: style, 18: renamed + ' ' + style,
                        21: renamed, 22: style}
        for record in font['name'].names:
            if record.nameID in replacements:
                record.string = replacements[record.nameID].encode(record.getEncoding())
        if 'CFF ' in font:
            cff = font['CFF '].cff
            cff.fontNames = [postscript]
            cff.topDictIndex[0].FamilyName = renamed
            cff.topDictIndex[0].FullName = renamed + ' ' + style
        output = ROOT / 'public/fonts' / (postscript + '.latin.woff2')
        font.save(output)
        check = TTFont(output)
        after = {cp: check['hmtx'][glyph] for cp, glyph in check.getBestCmap().items()}
        assert before == after, original + ': glyph coverage or advance widths changed'
        digest = hashlib.sha256(output.read_bytes()).hexdigest()[:12]
        filename = postscript + '.latin.' + digest + '.woff2'
        output.rename(output.with_name(filename))
        manifest[original] = filename
        weight = {'Regular': 400, 'Semibold': 600, 'Bold': 700, 'It': 400}[style]
        css_family = 'Source Sans' if family == 'Sans3' else 'Source Serif'
        faces.append(f"@font-face {{\n  font-family: '{css_family}';\n  src: url('/fonts/{filename}') format('woff2');\n  font-weight: {weight};\n  font-style: {'italic' if style == 'It' else 'normal'};\n  font-display: swap;\n  unicode-range: {RANGES};\n}}")
        print(original, (ROOT / 'public/fonts' / original).stat().st_size, '->', filename, output.with_name(filename).stat().st_size)
(ROOT / 'scripts/font-subsets.json').write_text(json.dumps(manifest, indent=2) + '\n')
css = ROOT / 'src/period.css'
text = css.read_text().split('/* Latin font subsets.')[0]
css.write_text(text.rstrip() + '\n/* Latin font subsets. Full originals above retain all other glyphs. */\n' + '\n'.join(faces) + '\n')

for obsolete in set(previous.values()) - set(manifest.values()):
    (ROOT / 'public/fonts' / obsolete).unlink(missing_ok=True)
