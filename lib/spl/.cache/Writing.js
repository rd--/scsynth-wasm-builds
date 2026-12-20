_declareType_6("Writing", false, "Writing", ["@Object", "@Geometry"], [
  "string",
  "referenceCoordinate",
  "alignmentRule",
], "String");
_declareMethodList_3(["Writing"], "Writing", [[
  ["boundingBox"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGMgPSBzZWxmLmxvd2VyTGVmdDsKCQlbCgkJCWMgLSBbMTAuMCwgMTAuMF0sCgkJCWMgKyBbc2VsZi5zdHJpbmcuc2l6ZSAqIDEwLjAsIDIwLjBdCgkJXQoJfQ==",
  function (_self) {
    let _c = _lowerLeft_1(_self);
    return [
      _hyphenMinus_2(_c, [10.0, 10.0]),
      _plusSign_2(_c, [_asterisk_2(_size_1(_string_1(_self)), 10.0), 20.0]),
    ];
  },
], [
  ["embeddingDimension"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5yZWZlcmVuY2VDb29yZGluYXRlLnNpemUKCX0=",
  function (_self) {
    return _size_1(_referenceCoordinate_1(_self));
  },
], [
  ["lowerLeft"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGMgPSBzZWxmLnJlZmVyZW5jZUNvb3JkaW5hdGU7CgkJc2VsZi5hbGlnbm1lbnRSdWxlLmNhc2VPZigKCQkJWwoJCQkJJ0NlbnRlcicgLT4gewoJCQkJCWMgLSBbc2VsZi5zdHJpbmcuc2l6ZSAqIDQuMCwgNS4wXQoJCQkJfSwKCQkJCSdMb3dlckxlZnQnIC0+IHsgYyB9LAoJCQkJJ0xvd2VyUmlnaHQnIC0+IHsKCQkJCQljIC0gW3NlbGYuc3RyaW5nLnNpemUgKiA4LjAsIDAuMF0KCQkJCX0KCQkJXQoJCSkKCX0=",
  function (_self) {
    let _c = _referenceCoordinate_1(_self);
    return _caseOf_2(_alignmentRule_1(_self), [
      _hyphenMinusGreaterThanSign_2("Center", function () {
        return _hyphenMinus_2(_c, [
          _asterisk_2(_size_1(_string_1(_self)), 4.0),
          5.0,
        ]);
      }),
      _hyphenMinusGreaterThanSign_2("LowerLeft", function () {
        return _c;
      }),
      _hyphenMinusGreaterThanSign_2("LowerRight", function () {
        return _hyphenMinus_2(_c, [
          _asterisk_2(_size_1(_string_1(_self)), 8.0),
          0.0,
        ]);
      }),
    ]);
  },
], [
  ["svgFragment"],
  ["self", "options"],
  "eyA6c2VsZiA6b3B0aW9ucyB8CgkJbGV0IHByZWNpc2lvbiA9IG9wdGlvbnNbJ3ByZWNpc2lvbiddOwoJCWxldCBbeCwgeV0gPSBzZWxmLmxvd2VyTGVmdDsKCQlbCgkJCSc8ZyB4PSIlIiB5PSIlIiB0cmFuc2Zvcm09InRyYW5zbGF0ZSglLCAlKSBzY2FsZSgxLCAtMSkiPicuZm9ybWF0KAoJCQkJWwoJCQkJCXguZGVjaW1hbFN0cmluZ1RvU2NhbGUocHJlY2lzaW9uKSwKCQkJCQl5LmRlY2ltYWxTdHJpbmdUb1NjYWxlKHByZWNpc2lvbiksCgkJCQkJeC5kZWNpbWFsU3RyaW5nVG9TY2FsZShwcmVjaXNpb24pLAoJCQkJCXkuZGVjaW1hbFN0cmluZ1RvU2NhbGUocHJlY2lzaW9uKQoJCQkJXQoJCQkpLAoJCQknPHRleHQgZmlsbD0iYmxhY2siIHN0cm9rZT0ibm9uZSIgZm9udC1mYW1pbHk9Im1vbm9zcGFjZSI+JTwvdGV4dD4nLmZvcm1hdCgKCQkJCVsKCQkJCQlzZWxmLnN0cmluZwoJCQkJXQoJCQkpLAoJCQknPC9nPicKCQldCgl9",
  function (_self, _options) {
    let _precision = _at_2(_options, "precision");
    let __SplVar1 = _assertIsOfSize_2(_lowerLeft_1(_self), 2n);
    let _x = _at_2(__SplVar1, 1n);
    let _y = _at_2(__SplVar1, 2n);
    return [
      _format_2('<g x="%" y="%" transform="translate(%, %) scale(1, -1)">', [
        _decimalStringToScale_2(_x, _precision),
        _decimalStringToScale_2(_y, _precision),
        _decimalStringToScale_2(_x, _precision),
        _decimalStringToScale_2(_y, _precision),
      ]),
      _format_2(
        '<text fill="black" stroke="none" font-family="monospace">%</text>',
        [_string_1(_self)],
      ),
      "</g>",
    ];
  },
]]);
_declareMethodList_3(["String"], "Writing", [[
  ["Writing"],
  ["self", "referenceCoordinate", "alignmentRule"],
  "eyA6c2VsZiA6cmVmZXJlbmNlQ29vcmRpbmF0ZSBMaXN0IDphbGlnbm1lbnRSdWxlIFN0cmluZyB8CgkJdW5jaGVja2VkV3JpdGluZyhzZWxmLCByZWZlcmVuY2VDb29yZGluYXRlLCBhbGlnbm1lbnRSdWxlKQoJfQ==",
  function (_self, _referenceCoordinate, _alignmentRule) {
    _referenceCoordinate = _List_1(_referenceCoordinate);
    _alignmentRule = _String_1(_alignmentRule);
    return _uncheckedWriting_3(_self, _referenceCoordinate, _alignmentRule);
  },
]]);
