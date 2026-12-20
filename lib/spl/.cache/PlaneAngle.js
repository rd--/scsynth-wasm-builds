_declareTrait_2("@PlaneAngle", "PlaneAngle");
_declareMethodList_3(["@PlaneAngle"], "PlaneAngle", [[
  ["cos"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pblJhZGlhbnMuY29zCgl9",
  function (_self) {
    return _cos_1(_inRadians_1(_self));
  },
], [
  ["dmsList"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pbkRlZ3JlZXMuZG1zTGlzdAoJfQ==",
  function (_self) {
    return _dmsList_1(_inDegrees_1(_self));
  },
], [
  ["inDegrees"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pblJhZGlhbnMgLyAxLjAucGkgKiAxODAuMAoJfQ==",
  function (_self) {
    return _asterisk_2(_solidus_2(_inRadians_1(_self), _pi_1(1.0)), 180.0);
  },
], [
  ["inGradians"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pblJhZGlhbnMgLyA0MDAuMAoJfQ==",
  function (_self) {
    return _solidus_2(_inRadians_1(_self), 400.0);
  },
], [
  ["inRadians"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi50eXBlUmVzcG9uc2liaWxpdHkoJ0BQbGFuZUFuZ2xlPj5pblJhZGlhbnMnKQoJfQ==",
  function (_self) {
    return _typeResponsibility_2(_self, "@PlaneAngle>>inRadians");
  },
], [
  ["isAcute"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pblJhZGlhbnMgPCAxLzIucGkKCX0=",
  function (_self) {
    return _lessThanSign_2(_inRadians_1(_self), _pi_1(_Fraction_2(1n, 2n)));
  },
], [
  ["isFull"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pblJhZGlhbnMuaXNWZXJ5Q2xvc2UoMi4wLnBpKQoJfQ==",
  function (_self) {
    return _isVeryClose_2(_inRadians_1(_self), _pi_1(2.0));
  },
], [
  ["isObtuse"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pblJhZGlhbnMgPiAxLzIucGkgJiB7CgkJCXNlbGYuaW5SYWRpYW5zIDwgMS4wLnBpCgkJfQoJfQ==",
  function (_self) {
    return _ampersand_2(
      _greaterThanSign_2(_inRadians_1(_self), _pi_1(_Fraction_2(1n, 2n))),
      function () {
        return _lessThanSign_2(_inRadians_1(_self), _pi_1(1.0));
      },
    );
  },
], [
  ["isReflex"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pblJhZGlhbnMgPiAxLnBpICYgewoJCQlzZWxmLmluUmFkaWFucyA8IDIucGkKCQl9Cgl9",
  function (_self) {
    return _ampersand_2(
      _greaterThanSign_2(_inRadians_1(_self), _pi_1(1n)),
      function () {
        return _lessThanSign_2(_inRadians_1(_self), _pi_1(2n));
      },
    );
  },
], [
  ["isRight"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pblJhZGlhbnMuaXNWZXJ5Q2xvc2UoMS8yLnBpKQoJfQ==",
  function (_self) {
    return _isVeryClose_2(_inRadians_1(_self), _pi_1(_Fraction_2(1n, 2n)));
  },
], [
  ["isStraight"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pblJhZGlhbnMuaXNWZXJ5Q2xvc2UoMS5waSkKCX0=",
  function (_self) {
    return _isVeryClose_2(_inRadians_1(_self), _pi_1(1n));
  },
], [
  ["sin"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pblJhZGlhbnMuc2luCgl9",
  function (_self) {
    return _sin_1(_inRadians_1(_self));
  },
], [
  ["tan"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pblJhZGlhbnMudGFuCgl9",
  function (_self) {
    return _tan_1(_inRadians_1(_self));
  },
], [
  ["vector"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pblJhZGlhbnMuYW5nbGVWZWN0b3IKCX0=",
  function (_self) {
    return _angleVector_1(_inRadians_1(_self));
  },
]]);
_declareMethodList_3(["Float"], "PlaneAngle", [[
  ["PlaneAngle"],
  ["self"],
  "eyA6c2VsZiB8CgkJUXVhbnRpdHkoc2VsZiwgJ3JhZGlhbnMnKQoJfQ==",
  function (_self) {
    return _Quantity_2(_self, "radians");
  },
]]);
_declareMethodList_3(["@Number"], "PlaneAngle", [[
  ["degrees"],
  ["self"],
  "eyA6c2VsZiB8CgkJKHNlbGYucGkgLyAxODApLnJhZGlhbnMKCX0=",
  function (_self) {
    return _radians_1(_solidus_2(_pi_1(_self), 180n));
  },
], [
  ["dmsList"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGIgPSBbNjAuMCwgNjAuMF07CgkJKHNlbGYuYWJzICogNjAuMCAqIDYwLjApLm1peGVkUmFkaXhFbmNvZGUoYikgKiBzZWxmLnNpZ24KCX0=",
  function (_self) {
    let _b = [60.0, 60.0];
    return _asterisk_2(
      _mixedRadixEncode_2(
        _asterisk_2(_asterisk_2(_abs_1(_self), 60.0), 60.0),
        _b,
      ),
      _sign_1(_self),
    );
  },
], [
  ["dmsString"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5kbXNMaXN0LmRtc1N0cmluZwoJfQ==",
  function (_self) {
    return _dmsString_1(_dmsList_1(_self));
  },
], [
  ["gradians"],
  ["self"],
  "eyA6c2VsZiB8CgkJKHNlbGYgKiA0MDAuMCkucmFkaWFucwoJfQ==",
  function (_self) {
    return _radians_1(_asterisk_2(_self, 400.0));
  },
]]);
_declareMethodList_3(["List"], "PlaneAngle", [[
  ["dmsList"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5mcm9tRG1zLmRtc0xpc3QKCX0=",
  function (_self) {
    return _dmsList_1(_fromDms_1(_self));
  },
], [
  ["dmsString"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IFtkLCBtLCBzXSA9IHNlbGYuZG1zTGlzdDsKCQknJcKwJeKAsiXigLMnLmZvcm1hdCgKCQkJWwoJCQkJZC5pbnRlZ2VyU3RyaW5nLAoJCQkJbS5pbnRlZ2VyU3RyaW5nLAoJCQkJcy5kZWNpbWFsU3RyaW5nVG9TY2FsZSgzTCkKCQkJXQoJCSkKCX0=",
  function (_self) {
    let __SplVar1 = _assertIsOfSize_2(_dmsList_1(_self), 3n);
    let _d = _at_2(__SplVar1, 1n);
    let _m = _at_2(__SplVar1, 2n);
    let _s = _at_2(__SplVar1, 3n);
    return _format_2("%°%′%″", [
      _integerString_1(_d),
      _integerString_1(_m),
      _decimalStringToScale_2(_s, 3n),
    ]);
  },
], [
  ["fromDms"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5udW1iZXJDb21wb3NlKFsxLjAsIDEuMCAvIDYwLjAsIDEuMCAvIDM2MDAuMF0pCgl9",
  function (_self) {
    return _numberCompose_2(_self, [
      1.0,
      _solidus_2(1.0, 60.0),
      _solidus_2(1.0, 3600.0),
    ]);
  },
]]);
_declareMethodList_3(["@Collection"], "PlaneAngle", [[
  ["degrees"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2xsZWN0KGRlZ3JlZXMvMSkKCX0=",
  function (_self) {
    return _collect_2(_self, _degrees_1);
  },
], [
  ["radians"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2xsZWN0KHJhZGlhbnMvMSkKCX0=",
  function (_self) {
    return _collect_2(_self, _radians_1);
  },
]]);
