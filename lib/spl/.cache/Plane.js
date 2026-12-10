_declareMethodList_3(["List"], "Plane", [[
  ["pointPlaneDistance"],
  ["plane", "point"],
  "eyA6cGxhbmUgOnBvaW50IHwKCQlwbGFuZS5zaWduZWRQb2ludFBsYW5lRGlzdGFuY2UocG9pbnQpLmFicwoJfQ==",
  sl.annotateFunction(function (_plane, _point) {
    /* Statements */
    return _abs_1(_signedPointPlaneDistance_2(_plane, _point));
  }, ["plane", "point"]),
], [
  ["signedPointPlaneDistance"],
  ["plane", "point"],
  "eyA6cGxhbmUgOnBvaW50IHwKCQlsZXQgW2EsIGIsIGMsIGRdID0gcGxhbmU7CgkJbGV0IFt4LCB5LCB6XSA9IHBvaW50OwoJCSgoYSAqIHgpICsgKGIgKiB5KSArIChjICogeikgKyBkKSAvICgoYSAqIGEpICsgKGIgKiBiKSArIChjICogYykpLnNxcnQKCX0=",
  sl.annotateFunction(function (_plane, _point) {
    /* Statements */
    let __SplVar1 = _assertIsOfSize_2(_plane, 4n);
    let _a = _at_2(__SplVar1, 1n);
    let _b = _at_2(__SplVar1, 2n);
    let _c = _at_2(__SplVar1, 3n);
    let _d = _at_2(__SplVar1, 4n);
    let __SplVar2 = _assertIsOfSize_2(_point, 3n);
    let _x = _at_2(__SplVar2, 1n);
    let _y = _at_2(__SplVar2, 2n);
    let _z = _at_2(__SplVar2, 3n);
    return _solidus_2(
      _plusSign_2(
        _plusSign_2(
          _plusSign_2(_asterisk_2(_a, _x), _asterisk_2(_b, _y)),
          _asterisk_2(_c, _z),
        ),
        _d,
      ),
      _sqrt_1(
        _plusSign_2(
          _plusSign_2(_asterisk_2(_a, _a), _asterisk_2(_b, _b)),
          _asterisk_2(_c, _c),
        ),
      ),
    );
  }, ["plane", "point"]),
]]);
