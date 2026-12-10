_declareType_6(
  "AxonometricProjection",
  false,
  "AxonometricProjection",
  ["@Object", "@Equal"],
  ["xRadius", "xTheta", "yRadius", "yTheta", "zRadius", "zTheta"],
  "Float",
);
_declareMethodList_3(["AxonometricProjection"], "AxonometricProjection", [[
  ["polarCoordinates"],
  ["self"],
  "eyA6c2VsZiB8CgkJWwoJCQlzZWxmLnhSYWRpdXMgc2VsZi54VGhldGE7CgkJCXNlbGYueVJhZGl1cyBzZWxmLnlUaGV0YTsKCQkJc2VsZi56UmFkaXVzIHNlbGYuelRoZXRhCgkJXQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return [[_xRadius_1(_self), _xTheta_1(_self)], [
      _yRadius_1(_self),
      _yTheta_1(_self),
    ], [_zRadius_1(_self), _zTheta_1(_self)]];
  }, ["self"]),
], [
  ["transformationMatrix"],
  ["self"],
  "eyA6c2VsZiB8CgkJWwoJCQlbCgkJCQlzZWxmLnhSYWRpdXMgKiBzZWxmLnhUaGV0YS5jb3MsCgkJCQlzZWxmLnlSYWRpdXMgKiBzZWxmLnlUaGV0YS5jb3MsCgkJCQlzZWxmLnpSYWRpdXMgKiBzZWxmLnpUaGV0YS5jb3MKCQkJXSwKCQkJWwoJCQkJc2VsZi54UmFkaXVzICogc2VsZi54VGhldGEuc2luLAoJCQkJc2VsZi55UmFkaXVzICogc2VsZi55VGhldGEuc2luLAoJCQkJc2VsZi56UmFkaXVzICogc2VsZi56VGhldGEuc2luCgkJCV0sCgkJCVsKCQkJCTAsCgkJCQkwLAoJCQkJMAoJCQldCgkJXQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return [[
      _asterisk_2(_xRadius_1(_self), _cos_1(_xTheta_1(_self))),
      _asterisk_2(_yRadius_1(_self), _cos_1(_yTheta_1(_self))),
      _asterisk_2(_zRadius_1(_self), _cos_1(_zTheta_1(_self))),
    ], [
      _asterisk_2(_xRadius_1(_self), _sin_1(_xTheta_1(_self))),
      _asterisk_2(_yRadius_1(_self), _sin_1(_yTheta_1(_self))),
      _asterisk_2(_zRadius_1(_self), _sin_1(_zTheta_1(_self))),
    ], [0n, 0n, 0n]];
  }, ["self"]),
], [
  ["unaryFunction"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IG1hdHJpeCA9IHNlbGYudHJhbnNmb3JtYXRpb25NYXRyaXg7CgkJeyA6YVZlY3RvciB8CgkJCWxldCBbeCwgeSwgX10gPSBtYXRyaXguZG90KGFWZWN0b3IpOwoJCQlbeCwgeV0KCQl9Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _matrix = _transformationMatrix_1(_self);
    return sl.annotateFunction(function (_aVector) {
      /* Statements */
      let __SplVar1 = _assertIsOfSize_2(_dot_2(_matrix, _aVector), 3n);
      let _x = _at_2(__SplVar1, 1n);
      let _y = _at_2(__SplVar1, 2n);
      let __SplUnused3 = _at_2(__SplVar1, 3n);
      return [_x, _y];
    }, ["aVector"]);
  }, ["self"]),
]]);
_declareMethodList_3(["Float"], "AxonometricProjection", [[
  ["AxonometricProjection"],
  ["gamma", "beta", "alpha", "z", "y", "x"],
  "eyA6Z2FtbWEgOmJldGEgOmFscGhhIDp6IDp5IDp4IHwKCQl1bmNoZWNrZWRBeG9ub21ldHJpY1Byb2plY3Rpb24oCgkJCXgsIDEucGkgLSBhbHBoYSwKCQkJeSwgMC41LnBpICsgYmV0YSwKCQkJeiwgZ2FtbWEKCQkpCgl9",
  sl.annotateFunction(function (_gamma, _beta, _alpha, _z, _y, _x) {
    /* Statements */
    return _uncheckedAxonometricProjection_6(
      _x,
      _hyphenMinus_2(_pi_1(1n), _alpha),
      _y,
      _plusSign_2(_pi_1(0.5), _beta),
      _z,
      _gamma,
    );
  }, ["gamma", "beta", "alpha", "z", "y", "x"]),
]]);
_declareMethodList_3(["List"], "AxonometricProjection", [[
  ["AxonometricProjection"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IFt4LCB5LCB6XSA9IHNlbGY7CgkJdW5jaGVja2VkQXhvbm9tZXRyaWNQcm9qZWN0aW9uKAoJCQl4WzFdLCB4WzJdLAoJCQl5WzFdLCB5WzJdLAoJCQl6WzFdLCB6WzJdCgkJKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let __SplVar2 = _assertIsOfSize_2(_self, 3n);
    let _x = _at_2(__SplVar2, 1n);
    let _y = _at_2(__SplVar2, 2n);
    let _z = _at_2(__SplVar2, 3n);
    return _uncheckedAxonometricProjection_6(
      _at_2(_x, 1n),
      _at_2(_x, 2n),
      _at_2(_y, 1n),
      _at_2(_y, 2n),
      _at_2(_z, 1n),
      _at_2(_z, 2n),
    );
  }, ["self"]),
]]);
_declareMethodList_3(["String"], "AxonometricProjection", [[
  ["namedAxonometricProjection"],
  ["self", "alpha"],
  "eyA6c2VsZiA6YWxwaGEgfAoJCXNlbGYuY2FzZU9mKAoJCQlbCgkJCQknQ2FiaW5ldE9ibGlxdWUnIC0+IHsgQXhvbm9tZXRyaWNQcm9qZWN0aW9uKGFscGhhLCAwLjAsIDAuMCwgMC41LCAxLjAsIDEuMCkgfQoJCQldCgkJKSB7CgkJCXNlbGYuZXJyb3IoJ25hbWVkQXhvbm9tZXRyaWNQcm9qZWN0aW9uOiBhbHBoYScpCgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _alpha) {
    /* Statements */
    return _caseOf_3(
      _self,
      [_hyphenMinusGreaterThanSign_2(
        "CabinetOblique",
        sl.annotateFunction(function () {
          /* Statements */
          return _AxonometricProjection_6(_alpha, 0.0, 0.0, 0.5, 1.0, 1.0);
        }, []),
      )],
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "namedAxonometricProjection: alpha");
      }, []),
    );
  }, ["self", "alpha"]),
], [
  ["namedAxonometricProjection"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jYXNlT2YoCgkJCVsKCQkJCSdDYXZhbGllck9ibGlxdWUnIC0+IHsgQXhvbm9tZXRyaWNQcm9qZWN0aW9uKDEvNC5waSwgMC4wLCAwLjAsIDEuMCwgMS4wLCAxLjApIH0sCgkJCQknSXNvbWV0cmljJyAtPiB7IEF4b25vbWV0cmljUHJvamVjdGlvbigxLzYucGksIDAuMCwgMS82LnBpLCAxLjAsIDEuMCwgMS4wKSB9LAoJCQkJJ1BsYW5vbWV0cmljJyAtPiB7IEF4b25vbWV0cmljUHJvamVjdGlvbigxLzUucGksIDAuMCwgMS80LnBpLCAxLjAsIDEuMCwgMS4wKSB9CgkJCV0KCQkpIHsKCQkJc2VsZi5lcnJvcignbmFtZWRBeG9ub21ldHJpY1Byb2plY3Rpb24nKQoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _caseOf_3(
      _self,
      [
        _hyphenMinusGreaterThanSign_2(
          "CavalierOblique",
          sl.annotateFunction(function () {
            /* Statements */
            return _AxonometricProjection_6(
              _pi_1(_Fraction_2(1n, 4n)),
              0.0,
              0.0,
              1.0,
              1.0,
              1.0,
            );
          }, []),
        ),
        _hyphenMinusGreaterThanSign_2(
          "Isometric",
          sl.annotateFunction(function () {
            /* Statements */
            return _AxonometricProjection_6(
              _pi_1(_Fraction_2(1n, 6n)),
              0.0,
              _pi_1(_Fraction_2(1n, 6n)),
              1.0,
              1.0,
              1.0,
            );
          }, []),
        ),
        _hyphenMinusGreaterThanSign_2(
          "Planometric",
          sl.annotateFunction(function () {
            /* Statements */
            return _AxonometricProjection_6(
              _pi_1(_Fraction_2(1n, 5n)),
              0.0,
              _pi_1(_Fraction_2(1n, 4n)),
              1.0,
              1.0,
              1.0,
            );
          }, []),
        ),
      ],
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "namedAxonometricProjection");
      }, []),
    );
  }, ["self"]),
]]);
