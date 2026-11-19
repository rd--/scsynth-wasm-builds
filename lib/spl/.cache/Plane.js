sl.extendTypeOrTraitWithMethod(
  "List",
  "Plane",
  "pointPlaneDistance",
  ["plane", "point"],
  sl.annotateFunction(function (_plane, _point) {
    /* Statements */
    return _abs_1(_signedPointPlaneDistance_2(_plane, _point));
  }, ["plane", "point"]),
  "{ :plane :point |\n\t\tplane.signedPointPlaneDistance(point).abs\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "Plane",
  "signedPointPlaneDistance",
  ["plane", "point"],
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
  "{ :plane :point |\n\t\tlet [a, b, c, d] = plane;\n\t\tlet [x, y, z] = point;\n\t\t((a * x) + (b * y) + (c * z) + d) / ((a * a) + (b * b) + (c * c)).sqrt\n\t}",
);
