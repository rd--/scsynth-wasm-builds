/*  Requires: LibraryItem  */

_declareMethodList_3(["List"], "Cartography", [[
  ["gallPetersProjection"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IFtsYW1iZGEsIHBoaV0gPSBzZWxmOwoJCVtwaGksIDIgKiBsYW1iZGEuc2luXQoJfQ==",
  function (_self) {
    let __SplVar1 = _assertIsOfSize_2(_self, 2n);
    let _lambda = _at_2(__SplVar1, 1n);
    let _phi = _at_2(__SplVar1, 2n);
    return [_phi, _asterisk_2(2n, _sin_1(_lambda))];
  },
], [
  ["gallStereographicProjection"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IFtsYW1iZGEsIHBoaV0gPSBzZWxmOwoJCVsKCQkJcGhpIC8gMi5zcXJ0LAoJCQkoMSArICgyLnNxcnQgLyAyKSkgKiAobGFtYmRhIC8gMikudGFuCgkJXQoJfQ==",
  function (_self) {
    let __SplVar2 = _assertIsOfSize_2(_self, 2n);
    let _lambda = _at_2(__SplVar2, 1n);
    let _phi = _at_2(__SplVar2, 2n);
    return [
      _solidus_2(_phi, _sqrt_1(2n)),
      _asterisk_2(
        _plusSign_2(1n, _solidus_2(_sqrt_1(2n), 2n)),
        _tan_1(_solidus_2(_lambda, 2n)),
      ),
    ];
  },
], [
  ["mercatorProjection"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IFtwaGksIGxhbWJkYV0gPSBzZWxmOwoJCVsKCQkJbGFtYmRhLAoJCQlwaGkudGFuLmFyY1NpbmgKCQldCgl9",
  function (_self) {
    let __SplVar3 = _assertIsOfSize_2(_self, 2n);
    let _phi = _at_2(__SplVar3, 1n);
    let _lambda = _at_2(__SplVar3, 2n);
    return [_lambda, _arcSinh_1(_tan_1(_phi))];
  },
]]);
_declareMethodList_3(["String"], "Cartography", [[
  ["namedCartographicProjection"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jYXNlT2YoWwoJCQknR2FsbC1QZXRlcnMnIC0+IHsgZ2FsbFBldGVyc1Byb2plY3Rpb24vMSB9LAoJCQknR2FsbCBTdGVyZW9ncmFwaGljJyAtPiB7IGdhbGxTdGVyZW9ncmFwaGljUHJvamVjdGlvbi8xIH0sCgkJCSdNZXJjYXRvcicgLT4geyBtZXJjYXRvclByb2plY3Rpb24vMSB9CgkJXSkKCX0=",
  function (_self) {
    return _caseOf_2(_self, [
      _hyphenMinusGreaterThanSign_2("Gall-Peters", function () {
        return _gallPetersProjection_1;
      }),
      _hyphenMinusGreaterThanSign_2("Gall Stereographic", function () {
        return _gallStereographicProjection_1;
      }),
      _hyphenMinusGreaterThanSign_2("Mercator", function () {
        return _mercatorProjection_1;
      }),
    ]);
  },
], [
  ["naturalEarthData"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZgoJCS5uYXR1cmFsRWFydGhVcmwKCQkuZmV0Y2hKc29uCgkJLnRoZW4geyA6ZGF0YSB8CgkJCUdlb0pzb24oZGF0YSkKCQl9Cgl9",
  function (_self) {
    return _then_2(_fetchJson_1(_naturalEarthUrl_1(_self)), function (_data) {
      return _GeoJson_1(_data);
    });
  },
], [
  ["naturalEarthUrl"],
  ["self"],
  "eyA6c2VsZiB8CgkJWwoJCQknaHR0cHM6Ly9yYXcuZ2l0aHVidXNlcmNvbnRlbnQuY29tLycKCQkJJ252a2Vsc28vbmF0dXJhbC1lYXJ0aC12ZWN0b3IvJwoJCQkncmVmcy9oZWFkcy9tYXN0ZXIvZ2VvanNvbi8nCgkJCXNlbGYKCQkJJy5nZW9qc29uJwoJCV0uc3RyaW5nQ2F0ZW5hdGUuVXJsCgl9",
  function (_self) {
    return _Url_1(
      _stringCatenate_1([
        "https://raw.githubusercontent.com/",
        "nvkelso/natural-earth-vector/",
        "refs/heads/master/geojson/",
        _self,
        ".geojson",
      ]),
    );
  },
], [
  ["withNaturalEarthData"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCXNlbGYKCQkubmF0dXJhbEVhcnRoVXJsCgkJLmZldGNoSnNvbgoJCS50aGVuIHsgOmRhdGEgfAoJCQlhRnVuY3Rpb24oR2VvSnNvbihkYXRhKSkKCQl9Cgl9",
  function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    );

    return _then_2(_fetchJson_1(_naturalEarthUrl_1(_self)), function (_data) {
      return _aFunction_1(_GeoJson_1(_data));
    });
  },
]]);
_declareMethodList_3(["System"], "Cartography", [[
  ["continentOutlines"],
  ["self", "dataSet"],
  "eyA6c2VsZiA6ZGF0YVNldCB8CgkJKGRhdGFTZXQgPSAnTG93UmVzb2x1dGlvbicpLmlmIHsKCQkJc2VsZi5yZXF1aXJlTGlicmFyeUl0ZW0oJ0NvbnRpbmVudE91dGxpbmVzL0xvd1Jlc29sdXRpb24nKQoJCX0gewoJCQlzZWxmLmVycm9yKCdTeXN0ZW0+PmNvbnRpbmVudE91dGxpbmVzOiB1bmtub3duIGRhdGEgc2V0JykKCQl9Cgl9",
  function (_self, _dataSet) {
    return _if_3(_equalsSign_2(_dataSet, "LowResolution"), function () {
      return _requireLibraryItem_2(_self, "ContinentOutlines/LowResolution");
    }, function () {
      return _error_2(_self, "System>>continentOutlines: unknown data set");
    });
  },
]]);
_addLibraryItem_2(
  _system,
  _recordToLibraryItem_1(
    _Record_1([
      ["name", "ContinentOutlines/LowResolution"],
      ["category", "Protocol/GeoJson"],
      [
        "url",
        "https://rohandrape.net/sw/hsc3-data/data/cartography/ContinentOutlines-LowResolution.json",
      ],
      ["mimeType", "application/json"],
      ["parser", _GeoJson_1],
    ]),
  ),
);
