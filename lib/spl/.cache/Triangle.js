/*  Requires: Polygon  */

_declareType_6(
  "Triangle",
  false,
  "Triangle",
  ["@Object", "@Store", "@Equal", "@Geometry"],
  ["vertexCoordinates"],
  "List",
);
_declareMethodList_3(["Triangle"], "Triangle", [[
  ["Polygon", "triangleToPolygon"],
  ["self"],
  "eyA6c2VsZiB8CgkJKHNlbGYuZW1iZWRkaW5nRGltZW5zaW9uID0gMikuaWYgewoJCQlzZWxmLnZlcnRleENvb3JkaW5hdGVzLlBvbHlnb24KCQl9IHsKCQkJc2VsZi5lcnJvcignUG9seWdvbjogZW1iZWRkaW5nRGltZW5zaW9uIG5vdCB0d28nKQoJCX0KCX0=",
  function (_self) {
    return _if_3(_equalsSign_2(_embeddingDimension_1(_self), 2n), function () {
      return _Polygon_1(_vertexCoordinates_1(_self));
    }, function () {
      return _error_2(_self, "Polygon: embeddingDimension not two");
    });
  },
], [
  ["Polyhedron", "triangleToPolyhedron"],
  ["self"],
  "eyA6c2VsZiB8CgkJKHNlbGYuZW1iZWRkaW5nRGltZW5zaW9uID0gMykuaWYgewoJCQlzZWxmLnZlcnRleENvb3JkaW5hdGVzLlBvbHloZWRyb24KCQl9IHsKCQkJc2VsZi5lcnJvcignUG9seWhlZHJvbjogZW1iZWRkaW5nRGltZW5zaW9uIG5vdCB0aHJlZScpCgkJfQoJfQ==",
  function (_self) {
    return _if_3(_equalsSign_2(_embeddingDimension_1(_self), 3n), function () {
      return _Polyhedron_1(_vertexCoordinates_1(_self));
    }, function () {
      return _error_2(_self, "Polyhedron: embeddingDimension not three");
    });
  },
], [
  ["altitudes"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IFthLCBiLCBjXSA9IHNlbGYuc2lkZUxlbmd0aHM7CgkJbGV0IFtwLCBxLCByXSA9IHNlbGYuaW50ZXJpb3JBbmdsZXM7CgkJW2IgKiByLnNpbiwgYyAqIHAuc2luLCBhICogcS5zaW5dCgl9",
  function (_self) {
    let __SplVar1 = _assertIsOfSize_2(_sideLengths_1(_self), 3n);
    let _a = _at_2(__SplVar1, 1n);
    let _b = _at_2(__SplVar1, 2n);
    let _c = _at_2(__SplVar1, 3n);
    let __SplVar2 = _assertIsOfSize_2(_interiorAngles_1(_self), 3n);
    let _p = _at_2(__SplVar2, 1n);
    let _q = _at_2(__SplVar2, 2n);
    let _r = _at_2(__SplVar2, 3n);
    return [
      _asterisk_2(_b, _sin_1(_r)),
      _asterisk_2(_c, _sin_1(_p)),
      _asterisk_2(_a, _sin_1(_q)),
    ];
  },
], [
  ["anticomplementaryTriangle"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5hbnRpcGVkYWxUcmlhbmdsZShzZWxmLm9ydGhvY2VudGVyKQoJfQ==",
  function (_self) {
    return _antipedalTriangle_2(_self, _orthocenter_1(_self));
  },
], [
  ["antipedalTriangle"],
  ["self", "p"],
  "eyA6c2VsZiA6cCB8CgkJbGV0IFthLCBiLCBjXSA9IHNlbGYuaW50ZXJpb3JBbmdsZXM7CgkJbGV0IFthbHBoYSwgYmV0YSwgZ2FtbWFdID0gc2VsZi50b1RyaWxpbmVhckNvb3JkaW5hdGVzKHApOwoJCXNlbGYuZnJvbVRyaWxpbmVhclZlcnRleE1hdHJpeCgKCQkJWwoJCQkJWwoJCQkJCTAgLSAoYmV0YSArIChhbHBoYSAqIGMuY29zKSkgKiAoZ2FtbWEgKyAoYWxwaGEgKiBiLmNvcykpLAoJCQkJCShnYW1tYSArIChhbHBoYSAqIGIuY29zKSkgKiAoYWxwaGEgKyAoYmV0YSAqIGMuY29zKSksCgkJCQkJKGJldGEgKyAoYWxwaGEgKiBjLmNvcykpICogKGFscGhhICsgKGdhbW1hICogYi5jb3MpKQoJCQkJXSwKCQkJCVsKCQkJCQkoZ2FtbWEgKyAoYmV0YSAqIGEuY29zKSkgKiAoYmV0YSArIChhbHBoYSAqIGMuY29zKSksCgkJCQkJMCAtIChnYW1tYSArIChiZXRhICogYS5jb3MpKSAqIChhbHBoYSArIChiZXRhICogYy5jb3MpKSwKCQkJCQkoYWxwaGEgKyAoYmV0YSAqIGMuY29zKSkgKiAoYmV0YSArIChnYW1tYSAqIGEuY29zKSkKCQkJCV0sCgkJCQlbCgkJCQkJKGJldGEgKyAoZ2FtbWEgKiBhLmNvcykpICogKGdhbW1hICsgKGFscGhhICogYi5jb3MpKSwKCQkJCQkoYWxwaGEgKyAoZ2FtbWEgKiBiLmNvcykpICogKGdhbW1hICsgKGJldGEgKiBhLmNvcykpLAoJCQkJCTAgLSAoYWxwaGEgKyAoZ2FtbWEgKiBiLmNvcykpICogKGJldGEgKyAoZ2FtbWEgKiBhLmNvcykpCgkJCQldCgkJCV0KCQkpCgl9",
  function (_self, _p) {
    let __SplVar3 = _assertIsOfSize_2(_interiorAngles_1(_self), 3n);
    let _a = _at_2(__SplVar3, 1n);
    let _b = _at_2(__SplVar3, 2n);
    let _c = _at_2(__SplVar3, 3n);
    let __SplVar4 = _assertIsOfSize_2(_toTrilinearCoordinates_2(_self, _p), 3n);
    let _alpha = _at_2(__SplVar4, 1n);
    let _beta = _at_2(__SplVar4, 2n);
    let _gamma = _at_2(__SplVar4, 3n);
    return _fromTrilinearVertexMatrix_2(_self, [[
      _asterisk_2(
        _hyphenMinus_2(0n, _plusSign_2(_beta, _asterisk_2(_alpha, _cos_1(_c)))),
        _plusSign_2(_gamma, _asterisk_2(_alpha, _cos_1(_b))),
      ),
      _asterisk_2(
        _plusSign_2(_gamma, _asterisk_2(_alpha, _cos_1(_b))),
        _plusSign_2(_alpha, _asterisk_2(_beta, _cos_1(_c))),
      ),
      _asterisk_2(
        _plusSign_2(_beta, _asterisk_2(_alpha, _cos_1(_c))),
        _plusSign_2(_alpha, _asterisk_2(_gamma, _cos_1(_b))),
      ),
    ], [
      _asterisk_2(
        _plusSign_2(_gamma, _asterisk_2(_beta, _cos_1(_a))),
        _plusSign_2(_beta, _asterisk_2(_alpha, _cos_1(_c))),
      ),
      _asterisk_2(
        _hyphenMinus_2(0n, _plusSign_2(_gamma, _asterisk_2(_beta, _cos_1(_a)))),
        _plusSign_2(_alpha, _asterisk_2(_beta, _cos_1(_c))),
      ),
      _asterisk_2(
        _plusSign_2(_alpha, _asterisk_2(_beta, _cos_1(_c))),
        _plusSign_2(_beta, _asterisk_2(_gamma, _cos_1(_a))),
      ),
    ], [
      _asterisk_2(
        _plusSign_2(_beta, _asterisk_2(_gamma, _cos_1(_a))),
        _plusSign_2(_gamma, _asterisk_2(_alpha, _cos_1(_b))),
      ),
      _asterisk_2(
        _plusSign_2(_alpha, _asterisk_2(_gamma, _cos_1(_b))),
        _plusSign_2(_gamma, _asterisk_2(_beta, _cos_1(_a))),
      ),
      _asterisk_2(
        _hyphenMinus_2(
          0n,
          _plusSign_2(_alpha, _asterisk_2(_gamma, _cos_1(_b))),
        ),
        _plusSign_2(_beta, _asterisk_2(_gamma, _cos_1(_a))),
      ),
    ]]);
  },
], [
  ["arcLength"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi52ZXJ0ZXhDb29yZGluYXRlcy5wb2x5Z29uQXJjTGVuZ3RoCgl9",
  function (_self) {
    return _polygonArcLength_1(_vertexCoordinates_1(_self));
  },
], [
  ["area"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi52ZXJ0ZXhDb29yZGluYXRlcy5zaG9lbGFjZUZvcm11bGEuYWJzCgl9",
  function (_self) {
    return _abs_1(_shoelaceFormula_1(_vertexCoordinates_1(_self)));
  },
], [
  ["bevanCircle"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5leGNlbnRyYWxUcmlhbmdsZS5jaXJjdW1jaXJjbGUKCX0=",
  function (_self) {
    return _circumcircle_1(_excentralTriangle_1(_self));
  },
], [
  ["bevanPoint"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi50cmlhbmdsZUNlbnRyZUEgeyA6YSA6YiA6YyB8CgkJCWIuY29zICsgYy5jb3MgLSBhLmNvcyAtIDEKCQl9Cgl9",
  function (_self) {
    return _triangleCentreA_2(_self, function (_a, _b, _c) {
      return _hyphenMinus_2(
        _hyphenMinus_2(_plusSign_2(_cos_1(_b), _cos_1(_c)), _cos_1(_a)),
        1n,
      );
    });
  },
], [
  ["boundingBox"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi52ZXJ0ZXhDb29yZGluYXRlcy5jb29yZGluYXRlQm91bmRpbmdCb3gKCX0=",
  function (_self) {
    return _coordinateBoundingBox_1(_vertexCoordinates_1(_self));
  },
], [
  ["brocardCircle"],
  ["self"],
  "eyA6c2VsZiB8CgkJQ2lyY2xlKAoJCQlzZWxmLmtpbWJlcmxpbmdDZW50ZXIoMTgyKSwKCQkJc2VsZi5icm9jYXJkRGlhbWV0ZXIgLyAyCgkJKQoJfQ==",
  function (_self) {
    return _Circle_2(
      _kimberlingCenter_2(_self, 182n),
      _solidus_2(_brocardDiameter_1(_self), 2n),
    );
  },
], [
  ["brocardDiameter"],
  ["self"],
  "eyA6c2VsZiB8CgkJKHNlbGYuc3ltbWVkaWFuUG9pbnQgLSBzZWxmLmNpcmN1bWNlbnRlcikubm9ybQoJfQ==",
  function (_self) {
    return _norm_1(
      _hyphenMinus_2(_symmedianPoint_1(_self), _circumcenter_1(_self)),
    );
  },
], [
  ["brocardMidpoint"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi50cmlhbmdsZUNlbnRyZUwgeyA6YSA6YiA6YyB8CgkJCWEgKiAoYi5zcXVhcmUgKyBjLnNxdWFyZSkKCQl9Cgl9",
  function (_self) {
    return _triangleCentreL_2(_self, function (_a, _b, _c) {
      return _asterisk_2(_a, _plusSign_2(_square_1(_b), _square_1(_c)));
    });
  },
], [
  ["brocardPoints"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IFthLCBiLCBjXSA9IHNlbGYuc2lkZUxlbmd0aHM7CgkJWwoJCQlzZWxmLmZyb21UcmlsaW5lYXJDb29yZGluYXRlcyhbYyAvIGIsIGEgLyBjLCBiIC8gYV0pLAoJCQlzZWxmLmZyb21UcmlsaW5lYXJDb29yZGluYXRlcyhbYiAvIGMsIGMgLyBhLCBhIC8gYl0pLAoJCQlzZWxmLnRyaWFuZ2xlQ2VudHJlTCB7IDphIDpiIDpjIHwKCQkJCWEgXiAtMy4wCgkJCX0KCQldCgl9",
  function (_self) {
    let __SplVar5 = _assertIsOfSize_2(_sideLengths_1(_self), 3n);
    let _a = _at_2(__SplVar5, 1n);
    let _b = _at_2(__SplVar5, 2n);
    let _c = _at_2(__SplVar5, 3n);
    return [
      _fromTrilinearCoordinates_2(_self, [
        _solidus_2(_c, _b),
        _solidus_2(_a, _c),
        _solidus_2(_b, _a),
      ]),
      _fromTrilinearCoordinates_2(_self, [
        _solidus_2(_b, _c),
        _solidus_2(_c, _a),
        _solidus_2(_a, _b),
      ]),
      _triangleCentreL_2(_self, function (_a, _b, _c) {
        return _circumflexAccent_2(_a, -3.0);
      }),
    ];
  },
], [
  ["centroid"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi50cmlhbmdsZUNlbnRyZUEgeyA6YSA6YiA6YyB8CgkJCWEuY3NjCgkJfQoJfQ==",
  function (_self) {
    return _triangleCentreA_2(_self, function (_a, _b, _c) {
      return _csc_1(_a);
    });
  },
], [
  ["cevianTriangle"],
  ["self", "p"],
  "eyA6c2VsZiA6cCB8CgkJbGV0IFthbHBoYSwgYmV0YSwgZ2FtbWFdID0gc2VsZi50b1RyaWxpbmVhckNvb3JkaW5hdGVzKHApOwoJCXNlbGYuZnJvbVRyaWxpbmVhclZlcnRleE1hdHJpeCgKCQkJWwoJCQkJMCBiZXRhIGdhbW1hOwoJCQkJYWxwaGEgMCBnYW1tYTsKCQkJCWFscGhhIGJldGEgMAoJCQldCgkJKQoJfQ==",
  function (_self, _p) {
    let __SplVar6 = _assertIsOfSize_2(_toTrilinearCoordinates_2(_self, _p), 3n);
    let _alpha = _at_2(__SplVar6, 1n);
    let _beta = _at_2(__SplVar6, 2n);
    let _gamma = _at_2(__SplVar6, 3n);
    return _fromTrilinearVertexMatrix_2(_self, [[0n, _beta, _gamma], [
      _alpha,
      0n,
      _gamma,
    ], [_alpha, _beta, 0n]]);
  },
], [
  ["circumcenter"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi50cmlhbmdsZUNlbnRyZUEgeyA6YSA6YiA6YyB8CgkJCWEuY29zCgkJfQoJfQ==",
  function (_self) {
    return _triangleCentreA_2(_self, function (_a, _b, _c) {
      return _cos_1(_a);
    });
  },
], [
  ["circumcircle"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi52ZXJ0ZXhDb29yZGluYXRlcy5jaXJjdW1jaXJjbGUKCX0=",
  function (_self) {
    return _circumcircle_1(_vertexCoordinates_1(_self));
  },
], [
  ["circumradius"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jaXJjdW1jaXJjbGUucmFkaXVzCgl9",
  function (_self) {
    return _radius_1(_circumcircle_1(_self));
  },
], [
  ["circumtangentialTriangle"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IFthLCBiLCBjXSA9IHNlbGYuaW50ZXJpb3JBbmdsZXM7CgkJbGV0IGYgPSB7IDp4IHwKCQkJKCgxIC8gMykgKiB4KS5jc2MKCQl9OwoJCWxldCBtID0gWwoJCQlbZihjIC0gYiksIGYoYiArICgyICogYykpLCAwIC0gZihjICsgKDIgKiBiKSldLAoJCQlbMCAtIGYoYSArICgyICogYykpLCBmKGEgLSBjKSwgZihjICsgKDIgKiBhKSldLAoJCQlbZihhICsgKDIgKiBiKSksIDAgLSBmKGIgKyAoMiAqIGEpKSwgZihiIC0gYSldCgkJXTsKCQlzZWxmLmZyb21UcmlsaW5lYXJWZXJ0ZXhNYXRyaXgobSkKCX0=",
  function (_self) {
    let __SplVar7 = _assertIsOfSize_2(_interiorAngles_1(_self), 3n);
    let _a = _at_2(__SplVar7, 1n);
    let _b = _at_2(__SplVar7, 2n);
    let _c = _at_2(__SplVar7, 3n);
    let _f_1 = function (_x) {
      return _csc_1(_asterisk_2(_solidus_2(1n, 3n), _x));
    };
    sl.splArityCheck(
      _f_1,
      1,
      "Initializer: _f_1",
    );
    let _m = [[
      _f_1(_hyphenMinus_2(_c, _b)),
      _f_1(_plusSign_2(_b, _asterisk_2(2n, _c))),
      _hyphenMinus_2(0n, _f_1(_plusSign_2(_c, _asterisk_2(2n, _b)))),
    ], [
      _hyphenMinus_2(0n, _f_1(_plusSign_2(_a, _asterisk_2(2n, _c)))),
      _f_1(_hyphenMinus_2(_a, _c)),
      _f_1(_plusSign_2(_c, _asterisk_2(2n, _a))),
    ], [
      _f_1(_plusSign_2(_a, _asterisk_2(2n, _b))),
      _hyphenMinus_2(0n, _f_1(_plusSign_2(_b, _asterisk_2(2n, _a)))),
      _f_1(_hyphenMinus_2(_b, _a)),
    ]];
    return _fromTrilinearVertexMatrix_2(_self, _m);
  },
], [
  ["clawsonPoint"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi50cmlhbmdsZUNlbnRyZUEgeyA6YSA6YiA6YyB8CgkJCWEudGFuCgkJfQoJfQ==",
  function (_self) {
    return _triangleCentreA_2(_self, function (_a, _b, _c) {
      return _tan_1(_a);
    });
  },
], [
  ["contactTriangle"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jZXZpYW5UcmlhbmdsZShzZWxmLmdlcmdvbm5lUG9pbnQpCgl9",
  function (_self) {
    return _cevianTriangle_2(_self, _gergonnePoint_1(_self));
  },
], [
  ["cosineCircle"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGwgPSBzZWxmLnNpZGVMZW5ndGhzOwoJCUNpcmNsZSgKCQkJc2VsZi5zeW1tZWRpYW5Qb2ludCwKCQkJbC5wcm9kdWN0IC8gbC5zcXVhcmUuc3VtCgkJKQoJfQ==",
  function (_self) {
    let _l = _sideLengths_1(_self);
    return _Circle_2(
      _symmedianPoint_1(_self),
      _solidus_2(_product_1(_l), _sum_1(_square_1(_l))),
    );
  },
], [
  ["deLongchampsPoint"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi50cmlhbmdsZUNlbnRyZUEgeyA6YSA6YiA6YyB8CgkJCWEuY29zIC0gKGIuY29zICogYy5jb3MpCgkJfQoJfQ==",
  function (_self) {
    return _triangleCentreA_2(_self, function (_a, _b, _c) {
      return _hyphenMinus_2(_cos_1(_a), _asterisk_2(_cos_1(_b), _cos_1(_c)));
    });
  },
], [["dimension"], ["self"], "eyA6c2VsZiB8CgkJMgoJfQ==", function (_self) {
  return 2n;
}], [
  ["embeddingDimension"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi52ZXJ0ZXhDb29yZGluYXRlcy5hbnlPbmUuc2l6ZQoJfQ==",
  function (_self) {
    return _size_1(_anyOne_1(_vertexCoordinates_1(_self)));
  },
], [
  ["equalDetourPoint"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi50cmlhbmdsZUNlbnRyZUEgeyA6YSA6YiA6YyB8CgkJCTEgKyAoKCgwLjUgKiBiKS5jb3MgKiAoMC41ICogYykuY29zKSAvICgwLjUgKiBhKS5jb3MpCgkJfQoJfQ==",
  function (_self) {
    return _triangleCentreA_2(_self, function (_a, _b, _c) {
      return _plusSign_2(
        1n,
        _solidus_2(
          _asterisk_2(
            _cos_1(_asterisk_2(0.5, _b)),
            _cos_1(_asterisk_2(0.5, _c)),
          ),
          _cos_1(_asterisk_2(0.5, _a)),
        ),
      );
    });
  },
], [
  ["eulerInfinityPoint"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi50cmlhbmdsZUNlbnRyZUEgeyA6YSA6YiA6YyB8CgkJCWEuY29zIC0gKDIgKiBiLmNvcyAqIGMuY29zKQoJCX0KCX0=",
  function (_self) {
    return _triangleCentreA_2(_self, function (_a, _b, _c) {
      return _hyphenMinus_2(
        _cos_1(_a),
        _asterisk_2(_asterisk_2(2n, _cos_1(_b)), _cos_1(_c)),
      );
    });
  },
], [
  ["eulerTriangle"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IFthLCBiLCBjXSA9IHNlbGYuaW50ZXJpb3JBbmdsZXM7CgkJbGV0IHggPSBhLnRhbjsKCQlsZXQgeSA9IGIudGFuOwoJCWxldCB6ID0gYy50YW47CgkJc2VsZi5mcm9tVHJpbGluZWFyVmVydGV4TWF0cml4KAoJCQlbCgkJCQlbKDIgKiB4KSArIHkgKyB6LCBhLnNpbiAqIGIuc2VjLCBhLnNpbiAqIGMuc2VjXSwKCQkJCVtiLnNpbiAqIGEuc2VjLCB4ICsgKDIgKiB5KSArIHosIGIuc2luICogYy5zZWNdLAoJCQkJW2Muc2luICogYS5zZWMsIGMuc2luICogYi5zZWMsIHggKyB5ICsgKDIgKiB6KV0KCQkJXQoJCSkKCX0=",
  function (_self) {
    let __SplVar8 = _assertIsOfSize_2(_interiorAngles_1(_self), 3n);
    let _a = _at_2(__SplVar8, 1n);
    let _b = _at_2(__SplVar8, 2n);
    let _c = _at_2(__SplVar8, 3n);
    let _x = _tan_1(_a);
    let _y = _tan_1(_b);
    let _z = _tan_1(_c);
    return _fromTrilinearVertexMatrix_2(_self, [[
      _plusSign_2(_plusSign_2(_asterisk_2(2n, _x), _y), _z),
      _asterisk_2(_sin_1(_a), _sec_1(_b)),
      _asterisk_2(_sin_1(_a), _sec_1(_c)),
    ], [
      _asterisk_2(_sin_1(_b), _sec_1(_a)),
      _plusSign_2(_plusSign_2(_x, _asterisk_2(2n, _y)), _z),
      _asterisk_2(_sin_1(_b), _sec_1(_c)),
    ], [
      _asterisk_2(_sin_1(_c), _sec_1(_a)),
      _asterisk_2(_sin_1(_c), _sec_1(_b)),
      _plusSign_2(_plusSign_2(_x, _y), _asterisk_2(2n, _z)),
    ]]);
  },
], [
  ["excenters"],
  ["self"],
  "eyA6c2VsZiB8CgkJWy0xIDEgMTsgMSAtMSAxOyAxIDEgLTFdLmNvbGxlY3QgeyA6YyB8CgkJCXNlbGYuZnJvbVRyaWxpbmVhckNvb3JkaW5hdGVzKGMpCgkJfQoJfQ==",
  function (_self) {
    return _collect_2(
      [[-1n, 1n, 1n], [1n, -1n, 1n], [1n, 1n, -1n]],
      function (_c) {
        return _fromTrilinearCoordinates_2(_self, _c);
      },
    );
  },
], [
  ["excentralTriangle"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5mcm9tVHJpbGluZWFyVmVydGV4TWF0cml4KAoJCQlbCgkJCQktMSAxIDE7CgkJCQkxIC0xIDE7CgkJCQkxIDEgLTEKCQkJXQoJCSkKCX0=",
  function (_self) {
    return _fromTrilinearVertexMatrix_2(_self, [[-1n, 1n, 1n], [1n, -1n, 1n], [
      1n,
      1n,
      -1n,
    ]]);
  },
], [
  ["excircles"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGMgPSBzZWxmLmV4Y2VudGVyczsKCQlsZXQgciA9IHNlbGYuZXhyYWRpaTsKCQlDaXJjbGUoYywgcikKCX0=",
  function (_self) {
    let _c = _excenters_1(_self);
    let _r = _exradii_1(_self);
    return _Circle_2(_c, _r);
  },
], [
  ["excirclesRadicalCircle"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IFthLCBiLCBjXSA9IHNlbGYuc2lkZUxlbmd0aHM7CgkJbGV0IGkgPSAoYS5zcXVhcmUgKiBiKSArIChhICogYi5zcXVhcmUpICsgKGEuc3F1YXJlICogYykgKyAoYSAqIGIgKiBjKSArIChiLnNxdWFyZSAqIGMpICsgKGEgKiBjLnNxdWFyZSkgKyAoYiAqIGMuc3F1YXJlKTsKCQlsZXQgciA9IChpIC8gKGEgKyBiICsgYSkpLnNxcnQgLyAyOwoJCUNpcmNsZSgKCQkJc2VsZi5zcGlla2VyQ2VudGVyLAoJCQlyCgkJKQoJfQ==",
  function (_self) {
    let __SplVar9 = _assertIsOfSize_2(_sideLengths_1(_self), 3n);
    let _a = _at_2(__SplVar9, 1n);
    let _b = _at_2(__SplVar9, 2n);
    let _c = _at_2(__SplVar9, 3n);
    let _i = _plusSign_2(
      _plusSign_2(
        _plusSign_2(
          _plusSign_2(
            _plusSign_2(
              _plusSign_2(
                _asterisk_2(_square_1(_a), _b),
                _asterisk_2(_a, _square_1(_b)),
              ),
              _asterisk_2(_square_1(_a), _c),
            ),
            _asterisk_2(_asterisk_2(_a, _b), _c),
          ),
          _asterisk_2(_square_1(_b), _c),
        ),
        _asterisk_2(_a, _square_1(_c)),
      ),
      _asterisk_2(_b, _square_1(_c)),
    );
    let _r = _solidus_2(
      _sqrt_1(_solidus_2(_i, _plusSign_2(_plusSign_2(_a, _b), _a))),
      2n,
    );
    return _Circle_2(_spiekerCenter_1(_self), _r);
  },
], [
  ["exeterPoint"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi50cmlhbmdsZUNlbnRyZUwgeyA6YSA6YiA6YyB8CgkJCWEgKiAoKGIgXiA0KSArIChjIF4gNCkgLSAoYSBeIDQpKQoJCX0KCX0=",
  function (_self) {
    return _triangleCentreL_2(_self, function (_a, _b, _c) {
      return _asterisk_2(
        _a,
        _hyphenMinus_2(
          _plusSign_2(_circumflexAccent_2(_b, 4n), _circumflexAccent_2(_c, 4n)),
          _circumflexAccent_2(_a, 4n),
        ),
      );
    });
  },
], [
  ["exradii"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHMgPSBzZWxmLnNlbWlwZXJpbWV0ZXI7CgkJbGV0IGwgPSBzZWxmLnNpZGVMZW5ndGhzOwoJCWxldCBmID0geyA6eCB8CgkJCWxldCBbYSwgYiwgY10gPSB4OwoJCQkoKHMgKiAocyAtIGIpICogKHMgLSBjKSkgLyAocyAtIGEpKS5zcXJ0CgkJfTsKCQlbMCAyIDFdLmNvbGxlY3QgeyA6ciB8CgkJCWwucm90YXRlKHIpLmYKCQl9Cgl9",
  function (_self) {
    let _s = _semiperimeter_1(_self);
    let _l = _sideLengths_1(_self);
    let _f_1 = function (_x) {
      let __SplVar10 = _assertIsOfSize_2(_x, 3n);
      let _a = _at_2(__SplVar10, 1n);
      let _b = _at_2(__SplVar10, 2n);
      let _c = _at_2(__SplVar10, 3n);
      return _sqrt_1(
        _solidus_2(
          _asterisk_2(
            _asterisk_2(_s, _hyphenMinus_2(_s, _b)),
            _hyphenMinus_2(_s, _c),
          ),
          _hyphenMinus_2(_s, _a),
        ),
      );
    };
    sl.splArityCheck(
      _f_1,
      1,
      "Initializer: _f_1",
    );
    return _collect_2([0n, 2n, 1n], function (_r) {
      return _f_1(_rotate_2(_l, _r));
    });
  },
], [
  ["extangentsTriangle"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IFt4LCB5LCB6XSA9IHNlbGYuaW50ZXJpb3JBbmdsZXMuY29zOwoJCXNlbGYuZnJvbVRyaWxpbmVhclZlcnRleE1hdHJpeCgKCQkJWwoJCQkJWzAgLSAoeCArIDEpLCB4ICsgeiwgeCArIHldLAoJCQkJW3kgKyB6LCAwIC0gKHkgKyAxKSwgeSArIHhdLAoJCQkJW3ogKyB5LCB6ICsgeCwgMCAtICh6ICsgMSldCgkJCV0KCQkpCgl9",
  function (_self) {
    let __SplVar11 = _assertIsOfSize_2(_cos_1(_interiorAngles_1(_self)), 3n);
    let _x = _at_2(__SplVar11, 1n);
    let _y = _at_2(__SplVar11, 2n);
    let _z = _at_2(__SplVar11, 3n);
    return _fromTrilinearVertexMatrix_2(_self, [[
      _hyphenMinus_2(0n, _plusSign_2(_x, 1n)),
      _plusSign_2(_x, _z),
      _plusSign_2(_x, _y),
    ], [
      _plusSign_2(_y, _z),
      _hyphenMinus_2(0n, _plusSign_2(_y, 1n)),
      _plusSign_2(_y, _x),
    ], [
      _plusSign_2(_z, _y),
      _plusSign_2(_z, _x),
      _hyphenMinus_2(0n, _plusSign_2(_z, 1n)),
    ]]);
  },
], [
  ["extouchTriangle"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jZXZpYW5UcmlhbmdsZShzZWxmLm5hZ2VsUG9pbnQpCgl9",
  function (_self) {
    return _cevianTriangle_2(_self, _nagelPoint_1(_self));
  },
], [["faceCount"], ["self"], "eyA6c2VsZiB8CgkJMUwKCX0=", function (_self) {
  return 1n;
}], [
  ["faceIndices"],
  ["self"],
  "eyA6c2VsZiB8CgkJW1sxTCAyTCAzTF1dCgl9",
  function (_self) {
    return [[1n, 2n, 3n]];
  },
], [
  ["farOutPoint"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi50cmlhbmdsZUNlbnRyZUwgeyA6YSA6YiA6YyB8CgkJCWEgKiAoKGIgXiA0LjApICsgKGMgXiA0LjApIC0gKGEgXiA0LjApIC0gKChiIF4gMi4wKSAqIChjIF4gMi4wKSkpCgkJfQoJfQ==",
  function (_self) {
    return _triangleCentreL_2(_self, function (_a, _b, _c) {
      return _asterisk_2(
        _a,
        _hyphenMinus_2(
          _hyphenMinus_2(
            _plusSign_2(
              _circumflexAccent_2(_b, 4.0),
              _circumflexAccent_2(_c, 4.0),
            ),
            _circumflexAccent_2(_a, 4.0),
          ),
          _asterisk_2(
            _circumflexAccent_2(_b, 2.0),
            _circumflexAccent_2(_c, 2.0),
          ),
        ),
      );
    });
  },
], [
  ["feuerbachPoint"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi50cmlhbmdsZUNlbnRyZUEgeyA6YSA6YiA6YyB8CgkJCTEuMCAtIChiIC0gYykuY29zCgkJfQoJfQ==",
  function (_self) {
    return _triangleCentreA_2(_self, function (_a, _b, _c) {
      return _hyphenMinus_2(1.0, _cos_1(_hyphenMinus_2(_b, _c)));
    });
  },
], [
  ["firstBrocardPoint"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IFthLCBiLCBjXSA9IHNlbGYuc2lkZUxlbmd0aHM7CgkJc2VsZi5mcm9tVHJpbGluZWFyQ29vcmRpbmF0ZXMoW2MgLyBiLCBhIC8gYywgYiAvIGFdKQoJfQ==",
  function (_self) {
    let __SplVar12 = _assertIsOfSize_2(_sideLengths_1(_self), 3n);
    let _a = _at_2(__SplVar12, 1n);
    let _b = _at_2(__SplVar12, 2n);
    let _c = _at_2(__SplVar12, 3n);
    return _fromTrilinearCoordinates_2(_self, [
      _solidus_2(_c, _b),
      _solidus_2(_a, _c),
      _solidus_2(_b, _a),
    ]);
  },
], [
  ["firstBrocardTriangle"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IFthLCBiLCBjXSA9IHNlbGYuc2lkZUxlbmd0aHM7CgkJc2VsZi5mcm9tVHJpbGluZWFyVmVydGV4TWF0cml4KAoJCQlbCgkJCQlbYSAqIGIgKiBjLCBjLmN1YmUsIGIuY3ViZV0sCgkJCQlbYy5jdWJlLCBhICogYiAqIGMsIGEuY3ViZV0sCgkJCQlbYi5jdWJlLCBhLmN1YmUsIGEgKiBiICogY10KCQkJXQoJCSkKCX0=",
  function (_self) {
    let __SplVar13 = _assertIsOfSize_2(_sideLengths_1(_self), 3n);
    let _a = _at_2(__SplVar13, 1n);
    let _b = _at_2(__SplVar13, 2n);
    let _c = _at_2(__SplVar13, 3n);
    return _fromTrilinearVertexMatrix_2(_self, [
      [_asterisk_2(_asterisk_2(_a, _b), _c), _cube_1(_c), _cube_1(_b)],
      [_cube_1(_c), _asterisk_2(_asterisk_2(_a, _b), _c), _cube_1(_a)],
      [_cube_1(_b), _cube_1(_a), _asterisk_2(_asterisk_2(_a, _b), _c)],
    ]);
  },
], [
  ["firstFermatPoint"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi50cmlhbmdsZUNlbnRyZUEgeyA6YSA6YiA6YyB8CgkJCShhICsgMS8zLnBpKS5jc2MKCQl9Cgl9",
  function (_self) {
    return _triangleCentreA_2(_self, function (_a, _b, _c) {
      return _csc_1(_plusSign_2(_a, _pi_1(_Fraction_2(1n, 3n))));
    });
  },
], [
  ["firstIsodynamicPoint"],
  ["t"],
  "eyA6dCB8CgkJdC50cmlhbmdsZUNlbnRyZUEgeyA6YSA6YiA6YyB8CgkJCShhICsgMS8zLnBpKS5zaW4KCQl9Cgl9",
  function (_t) {
    return _triangleCentreA_2(_t, function (_a, _b, _c) {
      return _sin_1(_plusSign_2(_a, _pi_1(_Fraction_2(1n, 3n))));
    });
  },
], [
  ["firstNapoleonPoint"],
  ["t"],
  "eyA6dCB8CgkJdC50cmlhbmdsZUNlbnRyZUEgeyA6YSA6YiA6YyB8CgkJCShhICsgMS82LnBpKS5jc2MKCQl9Cgl9",
  function (_t) {
    return _triangleCentreA_2(_t, function (_a, _b, _c) {
      return _csc_1(_plusSign_2(_a, _pi_1(_Fraction_2(1n, 6n))));
    });
  },
], [
  ["fromBarycentricCoordinates"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHYgPSBzZWxmLnZlcnRleENvb3JkaW5hdGVzOwoJCXsgOmxhbWJkYSB8CgkJCSh2ICogbGFtYmRhKS5zdW0KCQl9Cgl9",
  function (_self) {
    let _v = _vertexCoordinates_1(_self);
    return function (_lambda) {
      return _sum_1(_asterisk_2(_v, _lambda));
    };
  },
], [
  ["fromBarycentricCoordinates"],
  ["self", "lambda"],
  "eyA6c2VsZiA6bGFtYmRhIHwKCQlsZXQgZi8xID0gc2VsZi5mcm9tQmFyeWNlbnRyaWNDb29yZGluYXRlczsKCQlmKGxhbWJkYSkKCX0=",
  function (_self, _lambda) {
    let _f_1 = _fromBarycentricCoordinates_1(_self);
    sl.splArityCheck(
      _f_1,
      1,
      "Initializer: _f_1",
    );
    return _f_1(_lambda);
  },
], [
  ["fromTrilinearCoordinates"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGwgPSBzZWxmLnNpZGVMZW5ndGhzOwoJCXsgOmMgfAoJCQlsZXQgYiA9IChjICogbCkubm9ybWFsaXplU3VtOwoJCQlzZWxmLmZyb21CYXJ5Y2VudHJpY0Nvb3JkaW5hdGVzKGIpCgkJfQoJfQ==",
  function (_self) {
    let _l = _sideLengths_1(_self);
    return function (_c) {
      let _b = _normalizeSum_1(_asterisk_2(_c, _l));
      return _fromBarycentricCoordinates_2(_self, _b);
    };
  },
], [
  ["fromTrilinearCoordinates"],
  ["self", "c"],
  "eyA6c2VsZiA6YyB8CgkJbGV0IGYvMSA9IHNlbGYuZnJvbVRyaWxpbmVhckNvb3JkaW5hdGVzOwoJCWYoYykKCX0=",
  function (_self, _c) {
    let _f_1 = _fromTrilinearCoordinates_1(_self);
    sl.splArityCheck(
      _f_1,
      1,
      "Initializer: _f_1",
    );
    return _f_1(_c);
  },
], [
  ["fromTrilinearVertexMatrix"],
  ["self", "matrix"],
  "eyA6c2VsZiA6bWF0cml4IHwKCQltYXRyaXguY29sbGVjdCgKCQkJc2VsZi5mcm9tVHJpbGluZWFyQ29vcmRpbmF0ZXMKCQkpLlRyaWFuZ2xlCgl9",
  function (_self, _matrix) {
    return _Triangle_1(_collect_2(_matrix, _fromTrilinearCoordinates_1(_self)));
  },
], [
  ["gergonnePoint"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi50cmlhbmdsZUNlbnRyZUwgeyA6YSA6YiA6YyB8CgkJCShiICogYykgLyAoYiArIGMgLSBhKQoJCX0KCX0=",
  function (_self) {
    return _triangleCentreL_2(_self, function (_a, _b, _c) {
      return _solidus_2(
        _asterisk_2(_b, _c),
        _hyphenMinus_2(_plusSign_2(_b, _c), _a),
      );
    });
  },
], [
  ["hasIsoperimetricPoint"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5wZXJpbWV0ZXIgPiAoKDQgKiBzZWxmLmNpcmN1bXJhZGl1cykgKyBzZWxmLmlucmFkaXVzKQoJfQ==",
  function (_self) {
    return _greaterThanSign_2(
      _perimeter_1(_self),
      _plusSign_2(_asterisk_2(4n, _circumradius_1(_self)), _inradius_1(_self)),
    );
  },
], [
  ["heronsFormula"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IFthLCBiLCBjXSA9IHNlbGYuc2lkZUxlbmd0aHM7CgkJbGV0IHMgPSAoYSArIGIgKyBjKSAqIDAuNTsKCQkocyAqIChzIC0gYSkgKiAocyAtIGIpICogKHMgLSBjKSkuc3FydAoJfQ==",
  function (_self) {
    let __SplVar14 = _assertIsOfSize_2(_sideLengths_1(_self), 3n);
    let _a = _at_2(__SplVar14, 1n);
    let _b = _at_2(__SplVar14, 2n);
    let _c = _at_2(__SplVar14, 3n);
    let _s = _asterisk_2(_plusSign_2(_plusSign_2(_a, _b), _c), 0.5);
    return _sqrt_1(
      _asterisk_2(
        _asterisk_2(
          _asterisk_2(_s, _hyphenMinus_2(_s, _a)),
          _hyphenMinus_2(_s, _b),
        ),
        _hyphenMinus_2(_s, _c),
      ),
    );
  },
], [
  ["incenter"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi50cmlhbmdsZUNlbnRyZUwgeyA6YSA6YiA6YyB8CgkJCTEKCQl9Cgl9",
  function (_self) {
    return _triangleCentreL_2(_self, function (_a, _b, _c) {
      return 1n;
    });
  },
], [
  ["incircle"],
  ["self"],
  "eyA6c2VsZiB8CgkJQ2lyY2xlKHNlbGYuaW5jZW50ZXIsIHNlbGYuaW5yYWRpdXMpCgl9",
  function (_self) {
    return _Circle_2(_incenter_1(_self), _inradius_1(_self));
  },
], [
  ["innerSoddyCircle"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGEgPSBzZWxmLmFyZWE7CgkJbGV0IHIxID0gc2VsZi5pbnJhZGl1czsKCQlsZXQgcjIgPSBzZWxmLmNpcmN1bXJhZGl1czsKCQlsZXQgcyA9IHNlbGYuc2VtaXBlcmltZXRlcjsKCQlDaXJjbGUoCgkJCXNlbGYuZXF1YWxEZXRvdXJQb2ludCwKCQkJYSAvICgoNCAqIHIyKSArIHIxICsgKDIgKiBzKSkKCQkpCgl9",
  function (_self) {
    let _a = _area_1(_self);
    let _r1 = _inradius_1(_self);
    let _r2 = _circumradius_1(_self);
    let _s = _semiperimeter_1(_self);
    return _Circle_2(
      _equalDetourPoint_1(_self),
      _solidus_2(
        _a,
        _plusSign_2(
          _plusSign_2(_asterisk_2(4n, _r2), _r1),
          _asterisk_2(2n, _s),
        ),
      ),
    );
  },
], [
  ["inradius"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IFthLCBiLCBjXSA9IHNlbGYuc2lkZUxlbmd0aHM7CgkJbGV0IHMgPSAoYSArIGIgKyBjKSAqIDAuNTsKCQkoKChzIC0gYSkgKiAocyAtIGIpICogKHMgLSBjKSkgLyBzKS5zcXJ0Cgl9",
  function (_self) {
    let __SplVar15 = _assertIsOfSize_2(_sideLengths_1(_self), 3n);
    let _a = _at_2(__SplVar15, 1n);
    let _b = _at_2(__SplVar15, 2n);
    let _c = _at_2(__SplVar15, 3n);
    let _s = _asterisk_2(_plusSign_2(_plusSign_2(_a, _b), _c), 0.5);
    return _sqrt_1(
      _solidus_2(
        _asterisk_2(
          _asterisk_2(_hyphenMinus_2(_s, _a), _hyphenMinus_2(_s, _b)),
          _hyphenMinus_2(_s, _c),
        ),
        _s,
      ),
    );
  },
], [
  ["interiorAngles"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi52ZXJ0ZXhDb29yZGluYXRlcy5wb2x5Z29uSW50ZXJpb3JBbmdsZXMKCX0=",
  function (_self) {
    return _polygonInteriorAngles_1(_vertexCoordinates_1(_self));
  },
], [
  ["isAcute"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pbnRlcmlvckFuZ2xlcy5hbGxTYXRpc2Z5IHsgOmVhY2ggfAoJCQllYWNoIDwgMS8yLnBpCgkJfQoJfQ==",
  function (_self) {
    return _allSatisfy_2(_interiorAngles_1(_self), function (_each) {
      return _lessThanSign_2(_each, _pi_1(_Fraction_2(1n, 2n)));
    });
  },
], [
  ["isEquilateral"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pbnRlcmlvckFuZ2xlcy5hbGxTYXRpc2Z5IHsgOmVhY2ggfAoJCQllYWNoLmlzVmVyeUNsb3NlKDEvMy5waSkKCQl9Cgl9",
  function (_self) {
    return _allSatisfy_2(_interiorAngles_1(_self), function (_each) {
      return _isVeryClose_2(_each, _pi_1(_Fraction_2(1n, 3n)));
    });
  },
], [
  ["isHeronian"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGVwc2lsb24gPSAxRS05OwoJCXNlbGYuc2lkZUxlbmd0aHMuYWxsU2F0aXNmeSB7IDplYWNoIHwKCQkJZWFjaC5pc05lYXJJbnRlZ2VyKGVwc2lsb24pCgkJfSAmIHsKCQkJc2VsZi5hcmVhLmlzTmVhckludGVnZXIoZXBzaWxvbikKCQl9Cgl9",
  function (_self) {
    let _epsilon = _times_2(1n, _power_2(10n, -9n));
    return _ampersand_2(
      _allSatisfy_2(_sideLengths_1(_self), function (_each) {
        return _isNearInteger_2(_each, _epsilon);
      }),
      function () {
        return _isNearInteger_2(_area_1(_self), _epsilon);
      },
    );
  },
], [
  ["isIsosceles"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zaWRlTGVuZ3Rocy5kZWxldGVEdXBsaWNhdGVzKGlzVmVyeUNsb3NlLzIpLnNpemUgPD0gMgoJfQ==",
  function (_self) {
    return _lessThanSignEqualsSign_2(
      _size_1(_deleteDuplicates_2(_sideLengths_1(_self), _isVeryClose_2)),
      2n,
    );
  },
], [
  ["isOblique"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc1JpZ2h0Lm5vdAoJfQ==",
  function (_self) {
    return _not_1(_isRight_1(_self));
  },
], [
  ["isObtuse"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pbnRlcmlvckFuZ2xlcy5hbnlTYXRpc2Z5IHsgOmVhY2ggfAoJCQllYWNoID4gMS8yLnBpCgkJfQoJfQ==",
  function (_self) {
    return _anySatisfy_2(_interiorAngles_1(_self), function (_each) {
      return _greaterThanSign_2(_each, _pi_1(_Fraction_2(1n, 2n)));
    });
  },
], [
  ["isRight"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pbnRlcmlvckFuZ2xlcy5hbnlTYXRpc2Z5IHsgOmVhY2ggfAoJCQllYWNoLmlzVmVyeUNsb3NlKDEvMi5waSkKCQl9Cgl9",
  function (_self) {
    return _anySatisfy_2(_interiorAngles_1(_self), function (_each) {
      return _isVeryClose_2(_each, _pi_1(_Fraction_2(1n, 2n)));
    });
  },
], [
  ["isScalene"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc0lzb3NjZWxlcy5ub3QKCX0=",
  function (_self) {
    return _not_1(_isIsosceles_1(_self));
  },
], [
  ["isoperimetricPoint"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5oYXNJc29wZXJpbWV0cmljUG9pbnQuaWYgewoJCQlzZWxmLnRyaWFuZ2xlQ2VudHJlQSB7IDphIDpiIDpjIHwKCQkJCSgKCQkJCQkoMC41ICogYSkuc2VjCgkJCQkJKiAoMC41ICogYikuY29zCgkJCQkJKiAoMC41ICogYykuY29zCgkJCQkpIC0gMQoJCQl9CgkJfSB7CgkJCXNlbGYuZXJyb3IoJ2lzb3BlcmltZXRyaWNQb2ludDogbm8gc3VjaCBwb2ludCcpCgkJfQoJfQ==",
  function (_self) {
    return _if_3(_hasIsoperimetricPoint_1(_self), function () {
      return _triangleCentreA_2(_self, function (_a, _b, _c) {
        return _hyphenMinus_2(
          _asterisk_2(
            _asterisk_2(
              _sec_1(_asterisk_2(0.5, _a)),
              _cos_1(_asterisk_2(0.5, _b)),
            ),
            _cos_1(_asterisk_2(0.5, _c)),
          ),
          1n,
        );
      });
    }, function () {
      return _error_2(_self, "isoperimetricPoint: no such point");
    });
  },
], [
  ["kimberlingCenter"],
  ["self", "n"],
  "eyA6c2VsZiA6biB8CgkJbGV0IGYvMSA9IG4ua2ltYmVybGluZ0NlbnRlcjsKCQlmKHNlbGYpCgl9",
  function (_self, _n) {
    let _f_1 = _kimberlingCenter_1(_n);
    sl.splArityCheck(
      _f_1,
      1,
      "Initializer: _f_1",
    );
    return _f_1(_self);
  },
], [
  ["lemoineTriangle"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IFthLCBiLCBjXSA9IHNlbGYuc2lkZUxlbmd0aHM7CgkJbGV0IGYgPSB7IDppIDpqIDprIHwKCQkJKGkgKiBhLnNxdWFyZSkgKyAoaiAqIGIuc3F1YXJlKSArIChrICogYy5zcXVhcmUpCgkJfTsKCQlzZWxmLmZyb21UcmlsaW5lYXJWZXJ0ZXhNYXRyaXgoCgkJCVsKCQkJCVswLCAoYSAqIGMpIC8gZigtMiwgMSwgLTIpLCAoYSAqIGIpIC8gZigtMiwgLTIsIDEpXSwKCQkJCVsoYSAqIGMpIC8gZigxLCAtMiwgLTIpLCAwLCAoYSAqIGIpIC8gZigtMiwgLTIsIDEpXSwKCQkJCVsoYSAqIGMpIC8gZigxLCAtMiwgLTIpLCAoYSAqIGIpIC8gZigtMiwgMSwgLTIpLCAwXQoJCQldCgkJKQoJfQ==",
  function (_self) {
    let __SplVar16 = _assertIsOfSize_2(_sideLengths_1(_self), 3n);
    let _a = _at_2(__SplVar16, 1n);
    let _b = _at_2(__SplVar16, 2n);
    let _c = _at_2(__SplVar16, 3n);
    let _f_3 = function (_i, _j, _k) {
      return _plusSign_2(
        _plusSign_2(
          _asterisk_2(_i, _square_1(_a)),
          _asterisk_2(_j, _square_1(_b)),
        ),
        _asterisk_2(_k, _square_1(_c)),
      );
    };
    sl.splArityCheck(
      _f_3,
      3,
      "Initializer: _f_3",
    );
    return _fromTrilinearVertexMatrix_2(_self, [[
      0n,
      _solidus_2(_asterisk_2(_a, _c), _f_3(-2n, 1n, -2n)),
      _solidus_2(_asterisk_2(_a, _b), _f_3(-2n, -2n, 1n)),
    ], [
      _solidus_2(_asterisk_2(_a, _c), _f_3(1n, -2n, -2n)),
      0n,
      _solidus_2(_asterisk_2(_a, _b), _f_3(-2n, -2n, 1n)),
    ], [
      _solidus_2(_asterisk_2(_a, _c), _f_3(1n, -2n, -2n)),
      _solidus_2(_asterisk_2(_a, _b), _f_3(-2n, 1n, -2n)),
      0n,
    ]]);
  },
], [
  ["medialTriangle", "midpointPolygon"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi52ZXJ0ZXhDb29yZGluYXRlcy5tZWRpYWxUcmlhbmdsZS5UcmlhbmdsZQoJfQ==",
  function (_self) {
    return _Triangle_1(_medialTriangle_1(_vertexCoordinates_1(_self)));
  },
], [
  ["mittenpunkt"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi50cmlhbmdsZUNlbnRyZUwgeyA6YSA6YiA6YyB8CgkJCWIgKyBjIC0gYQoJCX0KCX0=",
  function (_self) {
    return _triangleCentreL_2(_self, function (_a, _b, _c) {
      return _hyphenMinus_2(_plusSign_2(_b, _c), _a);
    });
  },
], [
  ["nagelPoint"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi50cmlhbmdsZUNlbnRyZUwgeyA6YSA6YiA6YyB8CgkJCShiICsgYyAtIGEpIC8gYQoJCX0KCX0=",
  function (_self) {
    return _triangleCentreL_2(_self, function (_a, _b, _c) {
      return _solidus_2(_hyphenMinus_2(_plusSign_2(_b, _c), _a), _a);
    });
  },
], [
  ["ninePointCenter"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi50cmlhbmdsZUNlbnRyZUEgeyA6YSA6YiA6YyB8CgkJCShiIC0gYykuY29zCgkJfQoJfQ==",
  function (_self) {
    return _triangleCentreA_2(_self, function (_a, _b, _c) {
      return _cos_1(_hyphenMinus_2(_b, _c));
    });
  },
], [
  ["ninePointCircle"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi52ZXJ0ZXhDb29yZGluYXRlcy5uaW5lUG9pbnRDaXJjbGUKCX0=",
  function (_self) {
    return _ninePointCircle_1(_vertexCoordinates_1(_self));
  },
], [
  ["nobbsPoints"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IFthLCBiLCBjXSA9IHNlbGYuc2lkZUxlbmd0aHM7CgkJWwoJCQlbLTEgKiAoYSAtIGIgKyBjKSAqIGIsICgwIC0gYSArIGIgKyBjKSAqIGEsIDBdLAoJCQlbMCwgLTEgKiAoYSArIGIgLSBjKSAqIGMsIChhIC0gYiArIGMpICogYl0sCgkJCVsoYSArIGIgLSBjKSAqIGMsIDAsIC0xICogYSAqICgwIC0gYSArIGIgKyBjKV0KCQldLmNvbGxlY3QgeyA6ZWFjaCB8CgkJCXNlbGYuZnJvbVRyaWxpbmVhckNvb3JkaW5hdGVzKGVhY2gpCgkJfQoJfQ==",
  function (_self) {
    let __SplVar17 = _assertIsOfSize_2(_sideLengths_1(_self), 3n);
    let _a = _at_2(__SplVar17, 1n);
    let _b = _at_2(__SplVar17, 2n);
    let _c = _at_2(__SplVar17, 3n);
    return _collect_2([[
      _asterisk_2(
        _asterisk_2(-1n, _plusSign_2(_hyphenMinus_2(_a, _b), _c)),
        _b,
      ),
      _asterisk_2(_plusSign_2(_plusSign_2(_hyphenMinus_2(0n, _a), _b), _c), _a),
      0n,
    ], [
      0n,
      _asterisk_2(
        _asterisk_2(-1n, _hyphenMinus_2(_plusSign_2(_a, _b), _c)),
        _c,
      ),
      _asterisk_2(_plusSign_2(_hyphenMinus_2(_a, _b), _c), _b),
    ], [
      _asterisk_2(_hyphenMinus_2(_plusSign_2(_a, _b), _c), _c),
      0n,
      _asterisk_2(
        _asterisk_2(-1n, _a),
        _plusSign_2(_plusSign_2(_hyphenMinus_2(0n, _a), _b), _c),
      ),
    ]], function (_each) {
      return _fromTrilinearCoordinates_2(_self, _each);
    });
  },
], [
  ["orthicTriangle"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IFthLCBiLCBjXSA9IHNlbGYuaW50ZXJpb3JBbmdsZXM7CgkJc2VsZi5mcm9tVHJpbGluZWFyVmVydGV4TWF0cml4KAoJCQlbCgkJCQlbMCwgYi5zZWMsIGMuc2VjXSwKCQkJCVthLnNlYywgMCwgYy5zZWNdLAoJCQkJW2Euc2VjLCBiLnNlYywgMF0KCQkJXQoJCSkKCX0=",
  function (_self) {
    let __SplVar18 = _assertIsOfSize_2(_interiorAngles_1(_self), 3n);
    let _a = _at_2(__SplVar18, 1n);
    let _b = _at_2(__SplVar18, 2n);
    let _c = _at_2(__SplVar18, 3n);
    return _fromTrilinearVertexMatrix_2(_self, [[0n, _sec_1(_b), _sec_1(_c)], [
      _sec_1(_a),
      0n,
      _sec_1(_c),
    ], [_sec_1(_a), _sec_1(_b), 0n]]);
  },
], [
  ["orthocenter"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi50cmlhbmdsZUNlbnRyZUEgeyA6YSA6YiA6YyB8CgkJCWEuc2VjCgkJfQoJfQ==",
  function (_self) {
    return _triangleCentreA_2(_self, function (_a, _b, _c) {
      return _sec_1(_a);
    });
  },
], [
  ["outerSoddyCircle"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGEgPSBzZWxmLmFyZWE7CgkJbGV0IHIxID0gc2VsZi5pbnJhZGl1czsKCQlsZXQgcjIgPSBzZWxmLmNpcmN1bXJhZGl1czsKCQlsZXQgcyA9IHNlbGYuc2VtaXBlcmltZXRlcjsKCQlsZXQgciA9IGEgLyAoKDQgKiByMikgKyByMSAtICgyICogcykpOwoJCWxldCBjID0gKHIgPiAwKS5pZiB7CgkJCXNlbGYuZXF1YWxEZXRvdXJQb2ludAoJCX0gewoJCQlzZWxmLmlzb3BlcmltZXRyaWNQb2ludAoJCX07CgkJQ2lyY2xlKGMsIHIuYWJzKQoJfQ==",
  function (_self) {
    let _a = _area_1(_self);
    let _r1 = _inradius_1(_self);
    let _r2 = _circumradius_1(_self);
    let _s = _semiperimeter_1(_self);
    let _r = _solidus_2(
      _a,
      _hyphenMinus_2(
        _plusSign_2(_asterisk_2(4n, _r2), _r1),
        _asterisk_2(2n, _s),
      ),
    );
    let _c = _if_3(_greaterThanSign_2(_r, 0n), function () {
      return _equalDetourPoint_1(_self);
    }, function () {
      return _isoperimetricPoint_1(_self);
    });
    return _Circle_2(_c, _abs_1(_r));
  },
], [
  ["pedalTriangle"],
  ["self", "p"],
  "eyA6c2VsZiA6cCB8CgkJbGV0IFthLCBiLCBjXSA9IHNlbGYuaW50ZXJpb3JBbmdsZXM7CgkJbGV0IFthbHBoYSwgYmV0YSwgZ2FtbWFdID0gc2VsZi50b1RyaWxpbmVhckNvb3JkaW5hdGVzKHApOwoJCXNlbGYuZnJvbVRyaWxpbmVhclZlcnRleE1hdHJpeCgKCQkJWwoJCQkJWzAsIGJldGEgKyAoYWxwaGEgKiBjLmNvcyksIGdhbW1hICsgKGFscGhhICogYi5jb3MpXSwKCQkJCVthbHBoYSArIChiZXRhICogYy5jb3MpLCAwLCBnYW1tYSArIChiZXRhICogYS5jb3MpXSwKCQkJCVthbHBoYSArIChnYW1tYSAqIGIuY29zKSwgYmV0YSArIChnYW1tYSAqIGEuY29zKSwgMF0KCQkJXQoJCSkKCX0=",
  function (_self, _p) {
    let __SplVar19 = _assertIsOfSize_2(_interiorAngles_1(_self), 3n);
    let _a = _at_2(__SplVar19, 1n);
    let _b = _at_2(__SplVar19, 2n);
    let _c = _at_2(__SplVar19, 3n);
    let __SplVar20 = _assertIsOfSize_2(
      _toTrilinearCoordinates_2(_self, _p),
      3n,
    );
    let _alpha = _at_2(__SplVar20, 1n);
    let _beta = _at_2(__SplVar20, 2n);
    let _gamma = _at_2(__SplVar20, 3n);
    return _fromTrilinearVertexMatrix_2(_self, [[
      0n,
      _plusSign_2(_beta, _asterisk_2(_alpha, _cos_1(_c))),
      _plusSign_2(_gamma, _asterisk_2(_alpha, _cos_1(_b))),
    ], [
      _plusSign_2(_alpha, _asterisk_2(_beta, _cos_1(_c))),
      0n,
      _plusSign_2(_gamma, _asterisk_2(_beta, _cos_1(_a))),
    ], [
      _plusSign_2(_alpha, _asterisk_2(_gamma, _cos_1(_b))),
      _plusSign_2(_beta, _asterisk_2(_gamma, _cos_1(_a))),
      0n,
    ]]);
  },
], [
  ["perimeter"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zaWRlTGVuZ3Rocy5zdW0KCX0=",
  function (_self) {
    return _sum_1(_sideLengths_1(_self));
  },
], [
  ["polarCircle"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc09idHVzZS5pZiB7CgkJCUNpcmNsZSgKCQkJCXNlbGYub3J0aG9jZW50ZXIsCgkJCQkoKDQgKiBzZWxmLmNpcmN1bXJhZGl1cy5zcXVhcmUpIC0gKDAuNSAqIHNlbGYuc2lkZUxlbmd0aHMuc3F1YXJlLnN1bSkpLnNxcnQKCQkJKQoJCX0gewoJCQlzZWxmLmVycm9yKCdwb2xhckNpcmNsZTogbm90IG9idHVzZScpCgkJfQoJfQ==",
  function (_self) {
    return _if_3(_isObtuse_1(_self), function () {
      return _Circle_2(
        _orthocenter_1(_self),
        _sqrt_1(
          _hyphenMinus_2(
            _asterisk_2(4n, _square_1(_circumradius_1(_self))),
            _asterisk_2(0.5, _sum_1(_square_1(_sideLengths_1(_self)))),
          ),
        ),
      );
    }, function () {
      return _error_2(_self, "polarCircle: not obtuse");
    });
  },
], [
  ["powerCircles"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IFthLCBiLCBjXSA9IHNlbGYudmVydGV4Q29vcmRpbmF0ZXM7CgkJbGV0IFtwLCBxLCByXSA9IFthLCBiLCBjXS5tZWRpYWxUcmlhbmdsZTsKCQlDaXJjbGUoCgkJCVtwLCBxLCByXSwKCQkJWyhwIC0gYSkubm9ybSwgKHEgLSBiKS5ub3JtLCAociAtIGMpLm5vcm1dCgkJKQoJfQ==",
  function (_self) {
    let __SplVar21 = _assertIsOfSize_2(_vertexCoordinates_1(_self), 3n);
    let _a = _at_2(__SplVar21, 1n);
    let _b = _at_2(__SplVar21, 2n);
    let _c = _at_2(__SplVar21, 3n);
    let __SplVar22 = _assertIsOfSize_2(_medialTriangle_1([_a, _b, _c]), 3n);
    let _p = _at_2(__SplVar22, 1n);
    let _q = _at_2(__SplVar22, 2n);
    let _r = _at_2(__SplVar22, 3n);
    return _Circle_2([_p, _q, _r], [
      _norm_1(_hyphenMinus_2(_p, _a)),
      _norm_1(_hyphenMinus_2(_q, _b)),
      _norm_1(_hyphenMinus_2(_r, _c)),
    ]);
  },
], [
  ["project"],
  ["self", "projection"],
  "eyA6c2VsZiA6cHJvamVjdGlvbiB8CgkJc2VsZgoJCS52ZXJ0ZXhDb29yZGluYXRlcwoJCS5jb2xsZWN0KHByb2plY3Rpb24udW5hcnlGdW5jdGlvbikKCQkuVHJpYW5nbGUKCX0=",
  function (_self, _projection) {
    return _Triangle_1(
      _collect_2(_vertexCoordinates_1(_self), _unaryFunction_1(_projection)),
    );
  },
], [
  ["rotate"],
  ["self", "theta", "center"],
  "eyA6c2VsZiA6dGhldGEgOmNlbnRlciB8CgkJc2VsZi5Qb2x5Z29uLnJvdGF0ZSh0aGV0YSwgY2VudGVyKS52ZXJ0ZXhDb29yZGluYXRlcy5UcmlhbmdsZQoJfQ==",
  function (_self, _theta, _center) {
    return _Triangle_1(
      _vertexCoordinates_1(_rotate_3(_Polygon_1(_self), _theta, _center)),
    );
  },
], [
  ["rotate"],
  ["self", "theta"],
  "eyA6c2VsZiA6dGhldGEgfAoJCXNlbGYuUG9seWdvbi5yb3RhdGUodGhldGEpLnZlcnRleENvb3JkaW5hdGVzLlRyaWFuZ2xlCgl9",
  function (_self, _theta) {
    return _Triangle_1(
      _vertexCoordinates_1(_rotate_2(_Polygon_1(_self), _theta)),
    );
  },
], [
  ["scale"],
  ["self", "m"],
  "eyA6c2VsZiA6bSB8CgkJc2VsZi5Qb2x5Z29uLnNjYWxlKG0pLnZlcnRleENvb3JkaW5hdGVzLlRyaWFuZ2xlCgl9",
  function (_self, _m) {
    return _Triangle_1(_vertexCoordinates_1(_scale_2(_Polygon_1(_self), _m)));
  },
], [
  ["schifflerPoint"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi50cmlhbmdsZUNlbnRyZUEgeyA6YSA6YiA6YyB8CgkJCTEgLyAoYi5jb3MgLSBjLmNvcykKCQl9Cgl9",
  function (_self) {
    return _triangleCentreA_2(_self, function (_a, _b, _c) {
      return _solidus_2(1n, _hyphenMinus_2(_cos_1(_b), _cos_1(_c)));
    });
  },
], [
  ["schouteCenter"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi50cmlhbmdsZUNlbnRyZUwgeyA6YSA6YiA6YyB8CgkJCWEgKiAoKDIgKiBhLnNxdWFyZSkgLSBiLnNxdWFyZSAtIGMuc3F1YXJlKQoJCX0KCX0=",
  function (_self) {
    return _triangleCentreL_2(_self, function (_a, _b, _c) {
      return _asterisk_2(
        _a,
        _hyphenMinus_2(
          _hyphenMinus_2(_asterisk_2(2n, _square_1(_a)), _square_1(_b)),
          _square_1(_c),
        ),
      );
    });
  },
], [
  ["secondBrocardPoint"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IFthLCBiLCBjXSA9IHNlbGYuc2lkZUxlbmd0aHM7CgkJc2VsZi5mcm9tVHJpbGluZWFyQ29vcmRpbmF0ZXMoW2IgLyBjLCBjIC8gYSwgYSAvIGJdKQoJfQ==",
  function (_self) {
    let __SplVar23 = _assertIsOfSize_2(_sideLengths_1(_self), 3n);
    let _a = _at_2(__SplVar23, 1n);
    let _b = _at_2(__SplVar23, 2n);
    let _c = _at_2(__SplVar23, 3n);
    return _fromTrilinearCoordinates_2(_self, [
      _solidus_2(_b, _c),
      _solidus_2(_c, _a),
      _solidus_2(_a, _b),
    ]);
  },
], [
  ["secondBrocardTriangle"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IFthLCBiLCBjXSA9IHNlbGYuc2lkZUxlbmd0aHM7CgkJbGV0IFthbHBoYSwgYmV0YSwgZ2FtbWFdID0gc2VsZi5pbnRlcmlvckFuZ2xlczsKCQlzZWxmLmZyb21UcmlsaW5lYXJWZXJ0ZXhNYXRyaXgoCgkJCVsKCQkJCVsyICogYiAqIGMgKiBhbHBoYS5jb3MsIGEgKiBiLCBhICogY10sCgkJCQlbYSAqIGIsIDIgKiBhICogYyAqIGJldGEuY29zLCBiICogY10sCgkJCQlbYSAqIGMsIGIgKiBjLCAyICogYSAqIGIgKiBnYW1tYS5jb3NdCgkJCV0KCQkpCgl9",
  function (_self) {
    let __SplVar24 = _assertIsOfSize_2(_sideLengths_1(_self), 3n);
    let _a = _at_2(__SplVar24, 1n);
    let _b = _at_2(__SplVar24, 2n);
    let _c = _at_2(__SplVar24, 3n);
    let __SplVar25 = _assertIsOfSize_2(_interiorAngles_1(_self), 3n);
    let _alpha = _at_2(__SplVar25, 1n);
    let _beta = _at_2(__SplVar25, 2n);
    let _gamma = _at_2(__SplVar25, 3n);
    return _fromTrilinearVertexMatrix_2(_self, [[
      _asterisk_2(_asterisk_2(_asterisk_2(2n, _b), _c), _cos_1(_alpha)),
      _asterisk_2(_a, _b),
      _asterisk_2(_a, _c),
    ], [
      _asterisk_2(_a, _b),
      _asterisk_2(_asterisk_2(_asterisk_2(2n, _a), _c), _cos_1(_beta)),
      _asterisk_2(_b, _c),
    ], [
      _asterisk_2(_a, _c),
      _asterisk_2(_b, _c),
      _asterisk_2(_asterisk_2(_asterisk_2(2n, _a), _b), _cos_1(_gamma)),
    ]]);
  },
], [
  ["secondFermatPoint"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi50cmlhbmdsZUNlbnRyZUEgeyA6YSA6YiA6YyB8CgkJCShhIC0gMS8zLnBpKS5jc2MKCQl9Cgl9",
  function (_self) {
    return _triangleCentreA_2(_self, function (_a, _b, _c) {
      return _csc_1(_hyphenMinus_2(_a, _pi_1(_Fraction_2(1n, 3n))));
    });
  },
], [
  ["secondIsodynamicPoint"],
  ["t"],
  "eyA6dCB8CgkJdC50cmlhbmdsZUNlbnRyZUEgeyA6YSA6YiA6YyB8CgkJCShhIC0gMS8zLnBpKS5zaW4KCQl9Cgl9",
  function (_t) {
    return _triangleCentreA_2(_t, function (_a, _b, _c) {
      return _sin_1(_hyphenMinus_2(_a, _pi_1(_Fraction_2(1n, 3n))));
    });
  },
], [
  ["secondNapoleonPoint"],
  ["t"],
  "eyA6dCB8CgkJdC50cmlhbmdsZUNlbnRyZUEgeyA6YSA6YiA6YyB8CgkJCShhIC0gMS82LnBpKS5jc2MKCQl9Cgl9",
  function (_t) {
    return _triangleCentreA_2(_t, function (_a, _b, _c) {
      return _csc_1(_hyphenMinus_2(_a, _pi_1(_Fraction_2(1n, 6n))));
    });
  },
], [
  ["semiperimeter"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5wZXJpbWV0ZXIgKiAwLjUKCX0=",
  function (_self) {
    return _asterisk_2(_perimeter_1(_self), 0.5);
  },
], [
  ["sideLengths"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IFthLCBiLCBjXSA9IHNlbGYudmVydGV4Q29vcmRpbmF0ZXM7CgkJWwoJCQliLmV1Y2xpZGVhbkRpc3RhbmNlKGMpLAoJCQljLmV1Y2xpZGVhbkRpc3RhbmNlKGEpLAoJCQlhLmV1Y2xpZGVhbkRpc3RhbmNlKGIpCgkJXQoJfQ==",
  function (_self) {
    let __SplVar26 = _assertIsOfSize_2(_vertexCoordinates_1(_self), 3n);
    let _a = _at_2(__SplVar26, 1n);
    let _b = _at_2(__SplVar26, 2n);
    let _c = _at_2(__SplVar26, 3n);
    return [
      _euclideanDistance_2(_b, _c),
      _euclideanDistance_2(_c, _a),
      _euclideanDistance_2(_a, _b),
    ];
  },
], [
  ["signedArea"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IFthLCBiLCBjXSA9IHNlbGYudmVydGV4Q29vcmRpbmF0ZXM7CgkJKGIgLSBhKS5jcm9zcyhjIC0gYikgKiAwLjUKCX0=",
  function (_self) {
    let __SplVar27 = _assertIsOfSize_2(_vertexCoordinates_1(_self), 3n);
    let _a = _at_2(__SplVar27, 1n);
    let _b = _at_2(__SplVar27, 2n);
    let _c = _at_2(__SplVar27, 3n);
    return _asterisk_2(
      _cross_2(_hyphenMinus_2(_b, _a), _hyphenMinus_2(_c, _b)),
      0.5,
    );
  },
], [
  ["spiekerCenter"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi50cmlhbmdsZUNlbnRyZUwgeyA6YSA6YiA6YyB8CgkJCWIgKiBjICogKGIgKyBjKSAvKiBlcXYuIChiICsgYykgLyBhICovCgkJfQoJfQ==",
  function (_self) {
    return _triangleCentreL_2(_self, function (_a, _b, _c) {
      return _asterisk_2(_asterisk_2(_b, _c), _plusSign_2(_b, _c));
    });
  },
], [
  ["spiekerCircle"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5tZWRpYWxUcmlhbmdsZS5pbmNpcmNsZQoJfQ==",
  function (_self) {
    return _incircle_1(_medialTriangle_1(_self));
  },
], [
  ["surfaceNormal"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IFtwMSwgcDIsIHAzXSA9IHNlbGYudmVydGV4Q29vcmRpbmF0ZXM7CgkJbGV0IHUgPSBwMiAtIHAxOwoJCWxldCB2ID0gcDMgLSBwMTsKCQl1LmNyb3NzKHYpCgl9",
  function (_self) {
    let __SplVar28 = _assertIsOfSize_2(_vertexCoordinates_1(_self), 3n);
    let _p1 = _at_2(__SplVar28, 1n);
    let _p2 = _at_2(__SplVar28, 2n);
    let _p3 = _at_2(__SplVar28, 3n);
    let _u = _hyphenMinus_2(_p2, _p1);
    let _v = _hyphenMinus_2(_p3, _p1);
    return _cross_2(_u, _v);
  },
], [
  ["svgFragment"],
  ["self", "options"],
  "eyA6c2VsZiA6b3B0aW9ucyB8CgkJc2VsZi5Qb2x5Z29uLnN2Z0ZyYWdtZW50KG9wdGlvbnMpCgl9",
  function (_self, _options) {
    return _svgFragment_2(_Polygon_1(_self), _options);
  },
], [
  ["symmedialTriangle"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IFthLCBiLCBjXSA9IHNlbGYuc2lkZUxlbmd0aHM7CgkJc2VsZi5mcm9tVHJpbGluZWFyVmVydGV4TWF0cml4KAoJCQlbCgkJCQkwIGIgYzsKCQkJCWEgMCBjOwoJCQkJYSBiIDAKCQkJXQoJCSkKCX0=",
  function (_self) {
    let __SplVar29 = _assertIsOfSize_2(_sideLengths_1(_self), 3n);
    let _a = _at_2(__SplVar29, 1n);
    let _b = _at_2(__SplVar29, 2n);
    let _c = _at_2(__SplVar29, 3n);
    return _fromTrilinearVertexMatrix_2(_self, [[0n, _b, _c], [_a, 0n, _c], [
      _a,
      _b,
      0n,
    ]]);
  },
], [
  ["symmedianPoint"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi50cmlhbmdsZUNlbnRyZUwgeyA6YSA6YiA6YyB8CgkJCWEKCQl9Cgl9",
  function (_self) {
    return _triangleCentreL_2(_self, function (_a, _b, _c) {
      return _a;
    });
  },
], [
  ["tangentCircles"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IFthLCBiLCBjXSA9IHNlbGYuc2lkZUxlbmd0aHM7CgkJbGV0IFtwLCBxLCByXSA9IHNlbGYudmVydGV4Q29vcmRpbmF0ZXM7CgkJWwoJCQlDaXJjbGUocCwgKDAgLSBhICsgYiArIGMpIC8gMiksCgkJCUNpcmNsZShxLCAoYSAtIGIgKyBjKSAvIDIpLAoJCQlDaXJjbGUociwgKGEgKyBiIC0gYykgLyAyKQoJCV0KCX0=",
  function (_self) {
    let __SplVar30 = _assertIsOfSize_2(_sideLengths_1(_self), 3n);
    let _a = _at_2(__SplVar30, 1n);
    let _b = _at_2(__SplVar30, 2n);
    let _c = _at_2(__SplVar30, 3n);
    let __SplVar31 = _assertIsOfSize_2(_vertexCoordinates_1(_self), 3n);
    let _p = _at_2(__SplVar31, 1n);
    let _q = _at_2(__SplVar31, 2n);
    let _r = _at_2(__SplVar31, 3n);
    return [
      _Circle_2(
        _p,
        _solidus_2(
          _plusSign_2(_plusSign_2(_hyphenMinus_2(0n, _a), _b), _c),
          2n,
        ),
      ),
      _Circle_2(_q, _solidus_2(_plusSign_2(_hyphenMinus_2(_a, _b), _c), 2n)),
      _Circle_2(_r, _solidus_2(_hyphenMinus_2(_plusSign_2(_a, _b), _c), 2n)),
    ];
  },
], [
  ["tangentialTriangle"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IFthLCBiLCBjXSA9IHNlbGYuaW50ZXJpb3JBbmdsZXM7CgkJc2VsZi5mcm9tVHJpbGluZWFyVmVydGV4TWF0cml4KAoJCQlbCgkJCQlbMCAtIGEsIGIsIGNdLAoJCQkJW2EsIDAgLSBiLCBjXSwKCQkJCVthLCBiLCAwIC0gY10KCQkJXQoJCSkKCX0=",
  function (_self) {
    let __SplVar32 = _assertIsOfSize_2(_interiorAngles_1(_self), 3n);
    let _a = _at_2(__SplVar32, 1n);
    let _b = _at_2(__SplVar32, 2n);
    let _c = _at_2(__SplVar32, 3n);
    return _fromTrilinearVertexMatrix_2(_self, [
      [_hyphenMinus_2(0n, _a), _b, _c],
      [_a, _hyphenMinus_2(0n, _b), _c],
      [_a, _b, _hyphenMinus_2(0n, _c)],
    ]);
  },
], [
  ["toBarycentricCoordinates"],
  ["self", "c"],
  "eyA6c2VsZiA6YyB8CgkJbGV0IGYvMSA9IHNlbGYudG9CYXJ5Y2VudHJpY0Nvb3JkaW5hdGVzOwoJCWYoYykKCX0=",
  function (_self, _c) {
    let _f_1 = _toBarycentricCoordinates_1(_self);
    sl.splArityCheck(
      _f_1,
      1,
      "Initializer: _f_1",
    );
    return _f_1(_c);
  },
], [
  ["toBarycentricCoordinates"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IFthLCBiLCBjXSA9IHNlbGYudmVydGV4Q29vcmRpbmF0ZXM7CgkJdG9CYXJ5Y2VudHJpY0Nvb3JkaW5hdGVzKGEsIGIsIGMpCgl9",
  function (_self) {
    let __SplVar33 = _assertIsOfSize_2(_vertexCoordinates_1(_self), 3n);
    let _a = _at_2(__SplVar33, 1n);
    let _b = _at_2(__SplVar33, 2n);
    let _c = _at_2(__SplVar33, 3n);
    return _toBarycentricCoordinates_3(_a, _b, _c);
  },
], [
  ["toTrilinearCoordinates"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IFthLCBiLCBjXSA9IHNlbGYudmVydGV4Q29vcmRpbmF0ZXM7CgkJbGV0IHYgPSBzZWxmLnNpZGVMZW5ndGhzOwoJCWxldCBmLzEgPSB0b0JhcnljZW50cmljQ29vcmRpbmF0ZXMoYSwgYiwgYyk7CgkJeyA6eCB8CgkJCWYoeCkgLyB2CgkJfQoJfQ==",
  function (_self) {
    let __SplVar34 = _assertIsOfSize_2(_vertexCoordinates_1(_self), 3n);
    let _a = _at_2(__SplVar34, 1n);
    let _b = _at_2(__SplVar34, 2n);
    let _c = _at_2(__SplVar34, 3n);
    let _v = _sideLengths_1(_self);
    let _f_1 = _toBarycentricCoordinates_3(_a, _b, _c);
    sl.splArityCheck(
      _f_1,
      1,
      "Initializer: _f_1",
    );
    return function (_x) {
      return _solidus_2(_f_1(_x), _v);
    };
  },
], [
  ["toTrilinearCoordinates"],
  ["self", "c"],
  "eyA6c2VsZiA6YyB8CgkJbGV0IGYvMSA9IHNlbGYudG9UcmlsaW5lYXJDb29yZGluYXRlczsKCQlmKGMpCgl9",
  function (_self, _c) {
    let _f_1 = _toTrilinearCoordinates_1(_self);
    sl.splArityCheck(
      _f_1,
      1,
      "Initializer: _f_1",
    );
    return _f_1(_c);
  },
], [
  ["translate"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJc2VsZi5Qb2x5Z29uLnRyYW5zbGF0ZShvcGVyYW5kKS52ZXJ0ZXhDb29yZGluYXRlcy5UcmlhbmdsZQoJfQ==",
  function (_self, _operand) {
    return _Triangle_1(
      _vertexCoordinates_1(_translate_2(_Polygon_1(_self), _operand)),
    );
  },
], [
  ["triangleCentre"],
  ["self", "p/1", "f/3"],
  "eyA6c2VsZiA6cC8xIDpmLzMgfAoJCWxldCBbYSwgYiwgY10gPSBwKHNlbGYpOwoJCWxldCBhbHBoYSA9IGYoYSwgYiwgYyk7CgkJbGV0IGJldGEgPSBmKGIsIGMsIGEpOwoJCWxldCBnYW1tYSA9IGYoYywgYSwgYik7CgkJc2VsZi5mcm9tVHJpbGluZWFyQ29vcmRpbmF0ZXMoW2FscGhhLCBiZXRhLCBnYW1tYV0pCgl9",
  function (_self, _p_1, _f_3) {
    sl.splArityCheck(
      _p_1,
      1,
      "Function definition: _self, _p_1, _f_3",
    );
    sl.splArityCheck(
      _f_3,
      3,
      "Function definition: _self, _p_1, _f_3",
    );

    let __SplVar35 = _assertIsOfSize_2(_p_1(_self), 3n);
    let _a = _at_2(__SplVar35, 1n);
    let _b = _at_2(__SplVar35, 2n);
    let _c = _at_2(__SplVar35, 3n);
    let _alpha = _f_3(_a, _b, _c);
    let _beta = _f_3(_b, _c, _a);
    let _gamma = _f_3(_c, _a, _b);
    return _fromTrilinearCoordinates_2(_self, [_alpha, _beta, _gamma]);
  },
], [
  ["triangleCentreA"],
  ["self", "f/3"],
  "eyA6c2VsZiA6Zi8zIHwKCQlzZWxmLnRyaWFuZ2xlQ2VudHJlKGludGVyaW9yQW5nbGVzLzEsIGYvMykKCX0=",
  function (_self, _f_3) {
    sl.splArityCheck(
      _f_3,
      3,
      "Function definition: _self, _f_3",
    );

    return _triangleCentre_3(_self, _interiorAngles_1, _f_3);
  },
], [
  ["triangleCentreL"],
  ["self", "f/3"],
  "eyA6c2VsZiA6Zi8zIHwKCQlzZWxmLnRyaWFuZ2xlQ2VudHJlKHNpZGVMZW5ndGhzLzEsIGYvMykKCX0=",
  function (_self, _f_3) {
    sl.splArityCheck(
      _f_3,
      3,
      "Function definition: _self, _f_3",
    );

    return _triangleCentre_3(_self, _sideLengths_1, _f_3);
  },
], [
  ["unitNormal"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zdXJmYWNlTm9ybWFsLm5vcm1hbGl6ZQoJfQ==",
  function (_self) {
    return _normalize_1(_surfaceNormal_1(_self));
  },
], [["vertexCount"], ["self"], "eyA6c2VsZiB8CgkJMwoJfQ==", function (_self) {
  return 3n;
}]]);
_declareMethodList_3(["List"], "Triangle", [[
  ["Triangle"],
  ["self"],
  "eyA6c2VsZiB8CgkJKAoJCQlzZWxmLnNpemUgPSAzICYgewoJCQkJc2VsZi5pc01hdHJpeAoJCQl9CgkJKS5pZiB7CgkJCXVuY2hlY2tlZFRyaWFuZ2xlKHNlbGYpCgkJfSB7CgkJCXNlbGYuZXJyb3IoJ1RyaWFuZ2xlOiBpbnZhbGlkIG1hdHJpeCcpCgkJfQoJfQ==",
  function (_self) {
    return _if_3(
      _ampersand_2(_equalsSign_2(_size_1(_self), 3n), function () {
        return _isMatrix_1(_self);
      }),
      function () {
        return _uncheckedTriangle_1(_self);
      },
      function () {
        return _error_2(_self, "Triangle: invalid matrix");
      },
    );
  },
], [
  ["Triangle"],
  ["a", "b", "c"],
  "eyA6YSA6YiA6YyB8CgkJVHJpYW5nbGUoW2EgYiBjXSkKCX0=",
  function (_a, _b, _c) {
    return _Triangle_1([_a, _b, _c]);
  },
], [
  ["angleBisector"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IFtfLCBwLCBfXSA9IHNlbGY7CgkJbGV0IGEgPSBzZWxmLnBsYW5hckFuZ2xlOwoJCUluZmluaXRlTGluZShwLCBbMSwgYSAvIDJdLmZyb21Qb2xhckNvb3JkaW5hdGVzKQoJfQ==",
  function (_self) {
    let __SplVar36 = _assertIsOfSize_2(_self, 3n);
    let __SplUnused43 = _at_2(__SplVar36, 1n);
    let _p = _at_2(__SplVar36, 2n);
    let __SplUnused44 = _at_2(__SplVar36, 3n);
    let _a = _planarAngle_1(_self);
    return _InfiniteLine_2(
      _p,
      _fromPolarCoordinates_1([1n, _solidus_2(_a, 2n)]),
    );
  },
], [
  ["circumcircle"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IFthLCBiLCBjXSA9IHNlbGY7CgkJbGV0IFtheCwgYXldID0gYTsKCQlsZXQgW2J4LCBieV0gPSBiOwoJCWxldCBbY3gsIGN5XSA9IGM7CgkJbGV0IGFkID0gKGF4ICogYXgpICsgKGF5ICogYXkpOwoJCWxldCBiZCA9IChieCAqIGJ4KSArIChieSAqIGJ5KTsKCQlsZXQgY2QgPSAoY3ggKiBjeCkgKyAoY3kgKiBjeSk7CgkJbGV0IGQgPSAyICogKChheCAqIChieSAtIGN5KSkgKyAoYnggKiAoY3kgLSBheSkpICsgKGN4ICogKGF5IC0gYnkpKSk7CgkJbGV0IGNlbnRlciA9IFsKCQkJMSAvIGQgKiAoKGFkICogKGJ5IC0gY3kpKSArIChiZCAqIChjeSAtIGF5KSkgKyAoY2QgKiAoYXkgLSBieSkpKSwKCQkJMSAvIGQgKiAoKGFkICogKGN4IC0gYngpKSArIChiZCAqIChheCAtIGN4KSkgKyAoY2QgKiAoYnggLSBheCkpKQoJCV07CgkJbGV0IHJhZGl1cyA9IGNlbnRlci5ldWNsaWRlYW5EaXN0YW5jZShzZWxmLmFueU9uZSk7CgkJQ2lyY2xlKGNlbnRlciwgcmFkaXVzKQoJfQ==",
  function (_self) {
    let __SplVar37 = _assertIsOfSize_2(_self, 3n);
    let _a = _at_2(__SplVar37, 1n);
    let _b = _at_2(__SplVar37, 2n);
    let _c = _at_2(__SplVar37, 3n);
    let __SplVar38 = _assertIsOfSize_2(_a, 2n);
    let _ax = _at_2(__SplVar38, 1n);
    let _ay = _at_2(__SplVar38, 2n);
    let __SplVar39 = _assertIsOfSize_2(_b, 2n);
    let _bx = _at_2(__SplVar39, 1n);
    let _by = _at_2(__SplVar39, 2n);
    let __SplVar40 = _assertIsOfSize_2(_c, 2n);
    let _cx = _at_2(__SplVar40, 1n);
    let _cy = _at_2(__SplVar40, 2n);
    let _ad = _plusSign_2(_asterisk_2(_ax, _ax), _asterisk_2(_ay, _ay));
    let _bd = _plusSign_2(_asterisk_2(_bx, _bx), _asterisk_2(_by, _by));
    let _cd = _plusSign_2(_asterisk_2(_cx, _cx), _asterisk_2(_cy, _cy));
    let _d = _asterisk_2(
      2n,
      _plusSign_2(
        _plusSign_2(
          _asterisk_2(_ax, _hyphenMinus_2(_by, _cy)),
          _asterisk_2(_bx, _hyphenMinus_2(_cy, _ay)),
        ),
        _asterisk_2(_cx, _hyphenMinus_2(_ay, _by)),
      ),
    );
    let _center = [
      _asterisk_2(
        _solidus_2(1n, _d),
        _plusSign_2(
          _plusSign_2(
            _asterisk_2(_ad, _hyphenMinus_2(_by, _cy)),
            _asterisk_2(_bd, _hyphenMinus_2(_cy, _ay)),
          ),
          _asterisk_2(_cd, _hyphenMinus_2(_ay, _by)),
        ),
      ),
      _asterisk_2(
        _solidus_2(1n, _d),
        _plusSign_2(
          _plusSign_2(
            _asterisk_2(_ad, _hyphenMinus_2(_cx, _bx)),
            _asterisk_2(_bd, _hyphenMinus_2(_ax, _cx)),
          ),
          _asterisk_2(_cd, _hyphenMinus_2(_bx, _ax)),
        ),
      ),
    ];
    let _radius = _euclideanDistance_2(_center, _anyOne_1(_self));
    return _Circle_2(_center, _radius);
  },
], [
  ["equilateralTriangle"],
  ["center", "radius", "angle"],
  "eyA6Y2VudGVyIDpyYWRpdXMgOmFuZ2xlIHwKCQlsZXQgZiA9IHsgOm4gfAoJCQljZW50ZXIgKyBbCgkJCQlyYWRpdXMsCgkJCQlhbmdsZSArICgyLnBpICogbiAvIDMpCgkJCV0uZnJvbVBvbGFyQ29vcmRpbmF0ZXMKCQl9OwoJCVRyaWFuZ2xlKFswLmYgMS5mIDIuZl0pCgl9",
  function (_center, _radius, _angle) {
    let _f_1 = function (_n) {
      return _plusSign_2(
        _center,
        _fromPolarCoordinates_1([
          _radius,
          _plusSign_2(_angle, _solidus_2(_asterisk_2(_pi_1(2n), _n), 3n)),
        ]),
      );
    };
    sl.splArityCheck(
      _f_1,
      1,
      "Initializer: _f_1",
    );
    return _Triangle_1([_f_1(0n), _f_1(1n), _f_1(2n)]);
  },
], [
  ["medialTriangle"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IFthLCBiLCBjXSA9IHNlbGY7CgkJWwoJCQlbYiBjXS5taWRwb2ludCwKCQkJW2MgYV0ubWlkcG9pbnQsCgkJCVthIGJdLm1pZHBvaW50CgkJXQoJfQ==",
  function (_self) {
    let __SplVar41 = _assertIsOfSize_2(_self, 3n);
    let _a = _at_2(__SplVar41, 1n);
    let _b = _at_2(__SplVar41, 2n);
    let _c = _at_2(__SplVar41, 3n);
    return [
      _midpoint_1([_b, _c]),
      _midpoint_1([_c, _a]),
      _midpoint_1([_a, _b]),
    ];
  },
], [
  ["ninePointCircle"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5tZWRpYWxUcmlhbmdsZS5jaXJjbGVUaHJvdWdoCgl9",
  function (_self) {
    return _circleThrough_1(_medialTriangle_1(_self));
  },
]]);
_declareMethodList_3(["@Number"], "Triangle", [[
  ["aasTriangle"],
  ["alpha", "beta", "a"],
  "eyA6YWxwaGEgOmJldGEgOmEgfAoJCWxldCB4MiA9IGEgKiBhbHBoYS5jc2MgKiAoYWxwaGEgKyBiZXRhKS5zaW47CgkJbGV0IHgzID0gYSAqIGFscGhhLmNvdCAqIGJldGEuc2luOwoJCWxldCB5MyA9IGEgKiBiZXRhLnNpbjsKCQlUcmlhbmdsZShbMC4wIDAuMDsgeDIgMDsgeDMgeTNdKQoJfQ==",
  function (_alpha, _beta, _a) {
    let _x2 = _asterisk_2(
      _asterisk_2(_a, _csc_1(_alpha)),
      _sin_1(_plusSign_2(_alpha, _beta)),
    );
    let _x3 = _asterisk_2(_asterisk_2(_a, _cot_1(_alpha)), _sin_1(_beta));
    let _y3 = _asterisk_2(_a, _sin_1(_beta));
    return _Triangle_1([[0.0, 0.0], [_x2, 0n], [_x3, _y3]]);
  },
], [
  ["asaTriangle"],
  ["alpha", "c", "beta"],
  "eyA6YWxwaGEgOmMgOmJldGEgfAoJCWxldCB4ID0gYWxwaGEuY29zICogKGFscGhhICsgYmV0YSkuY3NjICogYmV0YS5zaW47CgkJbGV0IHkgPSBhbHBoYS5zaW4gKiAoYWxwaGEgKyBiZXRhKS5jc2MgKiBiZXRhLnNpbjsKCQlUcmlhbmdsZShbMC4wIDAuMF0sIFtjIDAuMF0sIFtjICogeCwgYyAqIHldKQoJfQ==",
  function (_alpha, _c, _beta) {
    let _x = _asterisk_2(
      _asterisk_2(_cos_1(_alpha), _csc_1(_plusSign_2(_alpha, _beta))),
      _sin_1(_beta),
    );
    let _y = _asterisk_2(
      _asterisk_2(_sin_1(_alpha), _csc_1(_plusSign_2(_alpha, _beta))),
      _sin_1(_beta),
    );
    return _Triangle_3([0.0, 0.0], [_c, 0.0], [
      _asterisk_2(_c, _x),
      _asterisk_2(_c, _y),
    ]);
  },
], [
  ["sasTriangle"],
  ["a", "gamma", "b"],
  "eyA6YSA6Z2FtbWEgOmIgfAoJCWxldCB4ID0gKChhIF4gMi4wKSArIChiIF4gMi4wKSAtICgyLjAgKiBhICogYiAqIGdhbW1hLmNvcykpLnNxcnQ7CgkJbGV0IHkgPSAoKGIgXiAyLjApIC0gKGEgKiBiICogZ2FtbWEuY29zKSkgLyB4OwoJCWxldCB6ID0gKGEgKiBiICogZ2FtbWEuc2luKSAvIHg7CgkJVHJpYW5nbGUoWzAuMCAwLjA7IHggMC4wOyB5IHpdKQoJfQ==",
  function (_a, _gamma, _b) {
    let _x = _sqrt_1(
      _hyphenMinus_2(
        _plusSign_2(_circumflexAccent_2(_a, 2.0), _circumflexAccent_2(_b, 2.0)),
        _asterisk_2(_asterisk_2(_asterisk_2(2.0, _a), _b), _cos_1(_gamma)),
      ),
    );
    let _y = _solidus_2(
      _hyphenMinus_2(
        _circumflexAccent_2(_b, 2.0),
        _asterisk_2(_asterisk_2(_a, _b), _cos_1(_gamma)),
      ),
      _x,
    );
    let _z = _solidus_2(_asterisk_2(_asterisk_2(_a, _b), _sin_1(_gamma)), _x);
    return _Triangle_1([[0.0, 0.0], [_x, 0.0], [_y, _z]]);
  },
], [
  ["sssTriangle"],
  ["a", "b", "c"],
  "eyA6YSA6YiA6YyB8CgkJbGV0IHogPSBhICsgYiArIGM7CgkJbGV0IG0gPSBbYSwgYiwgY10ubWF4OwoJCShtIDwgKHogLSBtKSkuaWYgewoJCQlsZXQgeCA9ICgoYiBeIDIuMCkgKyAoYyBeIDIuMCkgLSAoYSBeIDIuMCkpIC8gKDIuMCAqIGMpOwoJCQlsZXQgeSA9ICgoYSArIGIgLSBjKSAqIChhIC0gYiArIGMpICogKGIgKyBjIC0gYSkgKiAoYSArIGIgKyBjKSkuc3FydCAvICgyLjAgKiBjKTsKCQkJVHJpYW5nbGUoWzAuMCAwLjBdLCBbYyAwLjBdLCBbeCB5XSkKCQl9IHsKCQkJW2EsIGIsIGNdLmVycm9yKCdzc3NUcmlhbmdsZTogaW52YWxpZCB0cmlhbmdsZScpCgkJfQoJfQ==",
  function (_a, _b, _c) {
    let _z = _plusSign_2(_plusSign_2(_a, _b), _c);
    let _m = _max_1([_a, _b, _c]);
    return _if_3(_lessThanSign_2(_m, _hyphenMinus_2(_z, _m)), function () {
      let _x = _solidus_2(
        _hyphenMinus_2(
          _plusSign_2(
            _circumflexAccent_2(_b, 2.0),
            _circumflexAccent_2(_c, 2.0),
          ),
          _circumflexAccent_2(_a, 2.0),
        ),
        _asterisk_2(2.0, _c),
      );
      let _y = _solidus_2(
        _sqrt_1(
          _asterisk_2(
            _asterisk_2(
              _asterisk_2(
                _hyphenMinus_2(_plusSign_2(_a, _b), _c),
                _plusSign_2(_hyphenMinus_2(_a, _b), _c),
              ),
              _hyphenMinus_2(_plusSign_2(_b, _c), _a),
            ),
            _plusSign_2(_plusSign_2(_a, _b), _c),
          ),
        ),
        _asterisk_2(2.0, _c),
      );
      return _Triangle_3([0.0, 0.0], [_c, 0.0], [_x, _y]);
    }, function () {
      return _error_2([_a, _b, _c], "sssTriangle: invalid triangle");
    });
  },
]]);
_declareMethodList_3(["List"], "Triangle", [[
  ["sssTriangle"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IFthLCBiLCBjXSA9IHNlbGY7CgkJc3NzVHJpYW5nbGUoYSwgYiwgYykKCX0=",
  function (_self) {
    let __SplVar42 = _assertIsOfSize_2(_self, 3n);
    let _a = _at_2(__SplVar42, 1n);
    let _b = _at_2(__SplVar42, 2n);
    let _c = _at_2(__SplVar42, 3n);
    return _sssTriangle_3(_a, _b, _c);
  },
]]);
_declareMethodList_3(["Integer"], "Triangle", [[
  ["kimberlingCenter"],
  ["n"],
  "eyA6biB8CgkJeyA6dCB8CgkJCW4uY2FzZU9mKAoJCQkJWwoJCQkJCTFMIC0+IHsgdC5pbmNlbnRlciB9LAoJCQkJCTJMIC0+IHsgdC5jZW50cm9pZCB9LAoJCQkJCTNMIC0+IHsgdC5jaXJjdW1jZW50ZXIgfSwKCQkJCQk0TCAtPiB7IHQub3J0aG9jZW50ZXIgfSwKCQkJCQk1TCAtPiB7IHQubmluZVBvaW50Q2VudGVyIH0sCgkJCQkJNkwgLT4geyB0LnN5bW1lZGlhblBvaW50IH0sCgkJCQkJN0wgLT4geyB0Lmdlcmdvbm5lUG9pbnQgfSwKCQkJCQk4TCAtPiB7IHQubmFnZWxQb2ludCB9LAoJCQkJCTlMIC0+IHsgdC5taXR0ZW5wdW5rdCB9LAoJCQkJCTEwTCAtPiB7IHQuc3BpZWtlckNlbnRlciB9LAoJCQkJCTExTCAtPiB7IHQuZmV1ZXJiYWNoUG9pbnQgfSwKCQkJCQkxMkwgLT4gewoJCQkJCQl0LnRyaWFuZ2xlQ2VudHJlQSB7IDphIDpiIDpjIHwKCQkJCQkJCTEgKyAoYiAtIGMpLmNvcwoJCQkJCQl9CgkJCQkJfSwKCQkJCQkxM0wgLT4geyB0LmZpcnN0RmVybWF0UG9pbnQgfSwKCQkJCQkxNEwgLT4geyB0LnNlY29uZEZlcm1hdFBvaW50IH0sCgkJCQkJMTVMIC0+IHsgdC5maXJzdElzb2R5bmFtaWNQb2ludCB9LAoJCQkJCTE2TCAtPiB7IHQuc2Vjb25kSXNvZHluYW1pY1BvaW50IH0sCgkJCQkJMTdMIC0+IHsgdC5maXJzdE5hcG9sZW9uUG9pbnQgfSwKCQkJCQkxOEwgLT4geyB0LnNlY29uZE5hcG9sZW9uUG9pbnQgfSwKCQkJCQkxOUwgLT4geyB0LmNsYXdzb25Qb2ludCB9LAoJCQkJCTIwTCAtPiB7IHQuZGVMb25nY2hhbXBzUG9pbnQgfSwKCQkJCQkyMUwgLT4geyB0LnNjaGlmZmxlclBvaW50IH0sCgkJCQkJMjJMIC0+IHsgdC5leGV0ZXJQb2ludCB9LAoJCQkJCTIzTCAtPiB7IHQuZmFyT3V0UG9pbnQgfSwKCQkJCQkzMEwgLT4geyB0LmV1bGVySW5maW5pdHlQb2ludCB9LAoJCQkJCTM5TCAtPiB7IHQuYnJvY2FyZE1pZHBvaW50IH0sCgkJCQkJNDBMIC0+IHsgdC5iZXZhblBvaW50IH0sCgkJCQkJMTc1TCAtPiB7IHQuaXNvcGVyaW1ldHJpY1BvaW50IH0sCgkJCQkJMTc2TCAtPiB7IHQuZXF1YWxEZXRvdXJQb2ludCB9LAoJCQkJCTE4MkwgLT4gewoJCQkJCQl0LnRyaWFuZ2xlQ2VudHJlTCB7IDphIDpiIDpjIHwKCQkJCQkJCSgoYS5zcXVhcmUgKiAoYi5zcXVhcmUgKyBjLnNxdWFyZSkpICsgKDIgKiBiLnNxdWFyZSAqIGMuc3F1YXJlKSAtIChhIF4gNCkpIC8gKGIgKiBjKQoJCQkJCQl9CgkJCQkJfSwKCQkJCQkxODdMIC0+IHsgdC5zY2hvdXRlQ2VudGVyIH0KCQkJCV0KCQkJKSB7CgkJCQluLmVycm9yKCdraW1iZXJsaW5nQ2VudGVyOiB1bmtub3duIG4nKQoJCQl9CgkJfQoJfQ==",
  function (_n) {
    return function (_t) {
      return _caseOf_3(_n, [
        _hyphenMinusGreaterThanSign_2(1n, function () {
          return _incenter_1(_t);
        }),
        _hyphenMinusGreaterThanSign_2(2n, function () {
          return _centroid_1(_t);
        }),
        _hyphenMinusGreaterThanSign_2(3n, function () {
          return _circumcenter_1(_t);
        }),
        _hyphenMinusGreaterThanSign_2(4n, function () {
          return _orthocenter_1(_t);
        }),
        _hyphenMinusGreaterThanSign_2(5n, function () {
          return _ninePointCenter_1(_t);
        }),
        _hyphenMinusGreaterThanSign_2(6n, function () {
          return _symmedianPoint_1(_t);
        }),
        _hyphenMinusGreaterThanSign_2(7n, function () {
          return _gergonnePoint_1(_t);
        }),
        _hyphenMinusGreaterThanSign_2(8n, function () {
          return _nagelPoint_1(_t);
        }),
        _hyphenMinusGreaterThanSign_2(9n, function () {
          return _mittenpunkt_1(_t);
        }),
        _hyphenMinusGreaterThanSign_2(10n, function () {
          return _spiekerCenter_1(_t);
        }),
        _hyphenMinusGreaterThanSign_2(11n, function () {
          return _feuerbachPoint_1(_t);
        }),
        _hyphenMinusGreaterThanSign_2(12n, function () {
          return _triangleCentreA_2(_t, function (_a, _b, _c) {
            return _plusSign_2(1n, _cos_1(_hyphenMinus_2(_b, _c)));
          });
        }),
        _hyphenMinusGreaterThanSign_2(13n, function () {
          return _firstFermatPoint_1(_t);
        }),
        _hyphenMinusGreaterThanSign_2(14n, function () {
          return _secondFermatPoint_1(_t);
        }),
        _hyphenMinusGreaterThanSign_2(15n, function () {
          return _firstIsodynamicPoint_1(_t);
        }),
        _hyphenMinusGreaterThanSign_2(16n, function () {
          return _secondIsodynamicPoint_1(_t);
        }),
        _hyphenMinusGreaterThanSign_2(17n, function () {
          return _firstNapoleonPoint_1(_t);
        }),
        _hyphenMinusGreaterThanSign_2(18n, function () {
          return _secondNapoleonPoint_1(_t);
        }),
        _hyphenMinusGreaterThanSign_2(19n, function () {
          return _clawsonPoint_1(_t);
        }),
        _hyphenMinusGreaterThanSign_2(20n, function () {
          return _deLongchampsPoint_1(_t);
        }),
        _hyphenMinusGreaterThanSign_2(21n, function () {
          return _schifflerPoint_1(_t);
        }),
        _hyphenMinusGreaterThanSign_2(22n, function () {
          return _exeterPoint_1(_t);
        }),
        _hyphenMinusGreaterThanSign_2(23n, function () {
          return _farOutPoint_1(_t);
        }),
        _hyphenMinusGreaterThanSign_2(30n, function () {
          return _eulerInfinityPoint_1(_t);
        }),
        _hyphenMinusGreaterThanSign_2(39n, function () {
          return _brocardMidpoint_1(_t);
        }),
        _hyphenMinusGreaterThanSign_2(40n, function () {
          return _bevanPoint_1(_t);
        }),
        _hyphenMinusGreaterThanSign_2(175n, function () {
          return _isoperimetricPoint_1(_t);
        }),
        _hyphenMinusGreaterThanSign_2(176n, function () {
          return _equalDetourPoint_1(_t);
        }),
        _hyphenMinusGreaterThanSign_2(182n, function () {
          return _triangleCentreL_2(_t, function (_a, _b, _c) {
            return _solidus_2(
              _hyphenMinus_2(
                _plusSign_2(
                  _asterisk_2(
                    _square_1(_a),
                    _plusSign_2(_square_1(_b), _square_1(_c)),
                  ),
                  _asterisk_2(_asterisk_2(2n, _square_1(_b)), _square_1(_c)),
                ),
                _circumflexAccent_2(_a, 4n),
              ),
              _asterisk_2(_b, _c),
            );
          });
        }),
        _hyphenMinusGreaterThanSign_2(187n, function () {
          return _schouteCenter_1(_t);
        }),
      ], function () {
        return _error_2(_n, "kimberlingCenter: unknown n");
      });
    };
  },
]]);
_declareMethodList_3(["List"], "Triangle", [[
  ["xorTriangle"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IG5leHQgPSBzZWxmOwoJCWxldCBhbnN3ZXIgPSBbbmV4dF07CgkJewoJCQluZXh0LnNpemUgPiAxCgkJfS53aGlsZVRydWUgewoJCQluZXh0IDo9IG5leHQucGFydGl0aW9uQ29sbGVjdCgyLCAxKSB7IDplYWNoIHwKCQkJCShlYWNoWzJdICsgZWFjaFsxXSkgJSAyCgkJCX07CgkJCWFuc3dlci5hZGQhKG5leHQpCgkJfTsKCQlhbnN3ZXIKCX0=",
  function (_self) {
    let _next = _self;
    let _answer = [_next];
    _whileTrue_2(function () {
      return _greaterThanSign_2(_size_1(_next), 1n);
    }, function () {
      _next = _partitionCollect_4(_next, 2n, 1n, function (_each) {
        return _percentSign_2(
          _plusSign_2(_at_2(_each, 2n), _at_2(_each, 1n)),
          2n,
        );
      });
      return _addInPlace_2(_answer, _next);
    });
    return _answer;
  },
]]);
