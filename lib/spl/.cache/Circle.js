_declareType_6(
  "Circle",
  false,
  "Circle",
  ["@Object", "@Store", "@Equal", "@Geometry"],
  ["center", "radius"],
  "List",
);
_declareMethodList_3(["Circle"], "Circle", [[
  ["GeneralisedCircle", "circleToGeneralisedCircle"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGMgPSAxOwoJCWxldCBbciwgaV0gPSBzZWxmLmNlbnRlcjsKCQlsZXQgYWxwaGEgPSBDb21wbGV4KHIubmVnYXRlLCBpKTsKCQlsZXQgZCA9IGFscGhhLmFicy5zcXVhcmUgLSBzZWxmLnJhZGl1cy5zcXVhcmU7CgkJR2VuZXJhbGlzZWRDaXJjbGUoYywgYWxwaGEsIGQpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _c = 1n;
    let __SplVar1 = _assertIsOfSize_2(_center_1(_self), 2n);
    let _r = _at_2(__SplVar1, 1n);
    let _i = _at_2(__SplVar1, 2n);
    let _alpha = _Complex_2(_negate_1(_r), _i);
    let _d = _hyphenMinus_2(
      _square_1(_abs_1(_alpha)),
      _square_1(_radius_1(_self)),
    );
    return _GeneralisedCircle_3(_c, _alpha, _d);
  }, ["self"]),
], [
  ["arcLength"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jaXJjdW1mZXJlbmNlCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _circumference_1(_self);
  }, ["self"]),
], [
  ["area"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5yYWRpdXMuc3F1YXJlLnBpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _pi_1(_square_1(_radius_1(_self)));
  }, ["self"]),
], [
  ["boundingBox"],
  ["self"],
  "eyA6c2VsZiB8CgkJWwoJCQlzZWxmLmNlbnRlciAtIHNlbGYucmFkaXVzLAoJCQlzZWxmLmNlbnRlciArIHNlbGYucmFkaXVzCgkJXQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return [
      _hyphenMinus_2(_center_1(_self), _radius_1(_self)),
      _plusSign_2(_center_1(_self), _radius_1(_self)),
    ];
  }, ["self"]),
], [
  ["centroid"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jZW50ZXIKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _center_1(_self);
  }, ["self"]),
], [
  ["circumference"],
  ["self"],
  "eyA6c2VsZiB8CgkJKHNlbGYucmFkaXVzICogMikucGkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _pi_1(_asterisk_2(_radius_1(_self), 2n));
  }, ["self"]),
], [
  ["containsPoint"],
  ["self", "p"],
  "eyA6c2VsZiA6cCB8CgkJcC5ldWNsaWRlYW5EaXN0YW5jZShzZWxmLmNlbnRlcikgPD0gc2VsZi5yYWRpdXMKCX0=",
  sl.annotateFunction(function (_self, _p) {
    /* Statements */
    return _lessThanSignEqualsSign_2(
      _euclideanDistance_2(_p, _center_1(_self)),
      _radius_1(_self),
    );
  }, ["self", "p"]),
], [
  ["curvature"],
  ["self"],
  "eyA6c2VsZiB8CgkJMSAvIHNlbGYucmFkaXVzCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _solidus_2(1n, _radius_1(_self));
  }, ["self"]),
], [
  ["diameter"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5yYWRpdXMgKiAyCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _asterisk_2(_radius_1(_self), 2n);
  }, ["self"]),
], [
  ["dimension"],
  ["unused"],
  "eyA6dW51c2VkIHwKCQkxCgl9",
  sl.annotateFunction(function (_unused) {
    /* Statements */
    return 1n;
  }, ["unused"]),
], [
  ["eccentricity"],
  ["unused"],
  "eyA6dW51c2VkIHwKCQkwCgl9",
  sl.annotateFunction(function (_unused) {
    /* Statements */
    return 0n;
  }, ["unused"]),
], [
  ["embeddingDimension"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jZW50ZXIuc2l6ZQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _size_1(_center_1(_self));
  }, ["self"]),
], [
  ["implicitEquation"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IFthLCBiXSA9IHNlbGYuY2VudGVyOwoJCWxldCByU3F1YXJlZCA9IHNlbGYucmFkaXVzLnNxdWFyZTsKCQl7IDp4IDp5IHwKCQkJKHggLSBhKS5zcXVhcmUgKyAoeSAtIGIpLnNxdWFyZSAtIHJTcXVhcmVkCgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let __SplVar2 = _assertIsOfSize_2(_center_1(_self), 2n);
    let _a = _at_2(__SplVar2, 1n);
    let _b = _at_2(__SplVar2, 2n);
    let _rSquared = _square_1(_radius_1(_self));
    return sl.annotateFunction(function (_x, _y) {
      /* Statements */
      return _hyphenMinus_2(
        _plusSign_2(
          _square_1(_hyphenMinus_2(_x, _a)),
          _square_1(_hyphenMinus_2(_y, _b)),
        ),
        _rSquared,
      );
    }, ["x", "y"]);
  }, ["self"]),
], [
  ["inversiveDistance"],
  ["c1", "c2"],
  "eyA6YzEgOmMyIHwKCQlsZXQgYSA9IGMxLnJhZGl1czsKCQlsZXQgYiA9IGMyLnJhZGl1czsKCQlsZXQgYyA9IChjMi5jZW50ZXIgLSBjMS5jZW50ZXIpLm5vcm07CgkJKGMuc3F1YXJlIC0gYS5zcXVhcmUgLSBiLnNxdWFyZSkgLyAoMi4wICogYSAqIGIpCgl9",
  sl.annotateFunction(function (_c1, _c2) {
    /* Statements */
    let _a = _radius_1(_c1);
    let _b = _radius_1(_c2);
    let _c = _norm_1(_hyphenMinus_2(_center_1(_c2), _center_1(_c1)));
    return _solidus_2(
      _hyphenMinus_2(
        _hyphenMinus_2(_square_1(_c), _square_1(_a)),
        _square_1(_b),
      ),
      _asterisk_2(_asterisk_2(2.0, _a), _b),
    );
  }, ["c1", "c2"]),
], [
  ["inversiveDistanceDelta"],
  ["c1", "c2"],
  "eyA6YzEgOmMyIHwKCQljMS5pbnZlcnNpdmVEaXN0YW5jZShjMikuYWJzLmFyY0Nvc2gKCX0=",
  sl.annotateFunction(function (_c1, _c2) {
    /* Statements */
    return _arcCosh_1(_abs_1(_inversiveDistance_2(_c1, _c2)));
  }, ["c1", "c2"]),
], [
  ["isOrthogonalCircle"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJbGV0IHIxID0gc2VsZi5yYWRpdXM7CgkJbGV0IHIyID0gb3BlcmFuZC5yYWRpdXM7CgkJbGV0IGMxID0gc2VsZi5jZW50ZXI7CgkJbGV0IGMyID0gb3BlcmFuZC5jZW50ZXI7CgkJKHIxLnNxdWFyZSArIHIyLnNxdWFyZSkuaXNWZXJ5Q2xvc2UoCgkJCShjMiAtIGMxKS5ub3JtLnNxdWFyZQoJCSkKCX0=",
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    let _r1 = _radius_1(_self);
    let _r2 = _radius_1(_operand);
    let _c1 = _center_1(_self);
    let _c2 = _center_1(_operand);
    return _isVeryClose_2(
      _plusSign_2(_square_1(_r1), _square_1(_r2)),
      _square_1(_norm_1(_hyphenMinus_2(_c2, _c1))),
    );
  }, ["self", "operand"]),
], [
  ["perimeter"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jaXJjdW1mZXJlbmNlCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _circumference_1(_self);
  }, ["self"]),
], [
  ["randomPoint"],
  ["self", "rng", "shape"],
  "eyA6c2VsZiA6cm5nIDpzaGFwZSB8CgkJbGV0IGMgPSBzZWxmLmNlbnRlcjsKCQlsZXQgciA9IHNlbGYucmFkaXVzOwoJCWxldCB1ID0gVW5pdENpcmNsZSgpOwoJCXsKCQkJdS5yYW5kb21Qb2ludChybmcpICogciArIGMKCQl9ICEgc2hhcGUKCX0=",
  sl.annotateFunction(function (_self, _rng, _shape) {
    /* Statements */
    let _c = _center_1(_self);
    let _r = _radius_1(_self);
    let _u = _UnitCircle_0();
    return _exclamationMark_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _plusSign_2(_asterisk_2(_randomPoint_2(_u, _rng), _r), _c);
      }, []),
      _shape,
    );
  }, ["self", "rng", "shape"]),
], [
  ["scale"],
  ["self", "m"],
  "eyA6c2VsZiA6bSB8CgkJQ2lyY2xlKHNlbGYuY2VudGVyLCBzZWxmLnJhZGl1cyAqIG0pCgl9",
  sl.annotateFunction(function (_self, _m) {
    /* Statements */
    return _Circle_2(_center_1(_self), _asterisk_2(_radius_1(_self), _m));
  }, ["self", "m"]),
], [
  ["svgFragment"],
  ["self", "options"],
  "eyA6c2VsZiA6b3B0aW9ucyB8CgkJbGV0IHByZWNpc2lvbiA9IG9wdGlvbnNbJ3ByZWNpc2lvbiddOwoJCSc8Y2lyY2xlIGN4PSIlIiBjeT0iJSIgcj0iJSIgLz4nLmZvcm1hdCgKCQkJWwoJCQkJc2VsZi5jZW50ZXJbMV0uZGVjaW1hbFN0cmluZ1RvU2NhbGUocHJlY2lzaW9uKSwKCQkJCXNlbGYuY2VudGVyWzJdLmRlY2ltYWxTdHJpbmdUb1NjYWxlKHByZWNpc2lvbiksCgkJCQlzZWxmLnJhZGl1cy5kZWNpbWFsU3RyaW5nVG9TY2FsZShwcmVjaXNpb24pCgkJCV0KCQkpCgl9",
  sl.annotateFunction(function (_self, _options) {
    /* Statements */
    let _precision = _at_2(_options, "precision");
    return _format_2('<circle cx="%" cy="%" r="%" />', [
      _decimalStringToScale_2(_at_2(_center_1(_self), 1n), _precision),
      _decimalStringToScale_2(_at_2(_center_1(_self), 2n), _precision),
      _decimalStringToScale_2(_radius_1(_self), _precision),
    ]);
  }, ["self", "options"]),
], [
  ["translate"],
  ["self", "factor"],
  "eyA6c2VsZiA6ZmFjdG9yIHwKCQlzZWxmLmNlbnRlciA6PSBzZWxmLmNlbnRlciArIGZhY3RvcgoJfQ==",
  sl.annotateFunction(function (_self, _factor) {
    /* Statements */
    return _centerMutateInPlace_2(
      _self,
      _plusSign_2(_center_1(_self), _factor),
    );
  }, ["self", "factor"]),
], [
  ["translate"],
  ["self", "factor"],
  "eyA6c2VsZiA6ZmFjdG9yIHwKCQlDaXJjbGUoc2VsZi5jZW50ZXIgKyBmYWN0b3IsIHNlbGYucmFkaXVzKQoJfQ==",
  sl.annotateFunction(function (_self, _factor) {
    /* Statements */
    return _Circle_2(_plusSign_2(_center_1(_self), _factor), _radius_1(_self));
  }, ["self", "factor"]),
], [
  ["x"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jZW50ZXJbMV0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _at_2(_center_1(_self), 1n);
  }, ["self"]),
], [
  ["y"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jZW50ZXJbMl0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _at_2(_center_1(_self), 2n);
  }, ["self"]),
]]);
_declareMethodList_3(["List"], "Circle", [[
  ["Circle"],
  ["center", "radius"],
  "eyA6Y2VudGVyIDpyYWRpdXMgfAoJCShjZW50ZXIucmFuayA+IDEpLmlmIHsKCQkJY2VudGVyLndpdGhDb2xsZWN0KHJhZGl1cy5uZXN0LCBDaXJjbGUvMikKCQl9IHsKCQkJdW5jaGVja2VkQ2lyY2xlKGNlbnRlciwgcmFkaXVzKQoJCX0KCX0=",
  sl.annotateFunction(function (_center, _radius) {
    /* Statements */
    return _if_3(
      _greaterThanSign_2(_rank_1(_center), 1n),
      sl.annotateFunction(function () {
        /* Statements */
        return _withCollect_3(_center, _nest_1(_radius), _Circle_2);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _uncheckedCircle_2(_center, _radius);
      }, []),
    );
  }, ["center", "radius"]),
], [
  ["circleThrough"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGsgPSBzZWxmLnNpemU7CgkJKGsgPCAyIHwgeyBrID4gMyB9KS5pZiB7CgkJCXNlbGYuZXJyb3IoJ2NpcmNsZVRocm91Z2gnKQoJCX0gewoJCQlrLmNhc2VPZihbCgkJCQkyIC0+IHsKCQkJCQlsZXQgW2EsIGJdID0gc2VsZjsKCQkJCQlsZXQgYyA9IChhICsgYikgLyAyOwoJCQkJCWxldCByID0gYS5ldWNsaWRlYW5EaXN0YW5jZShiKSAvIDI7CgkJCQkJQ2lyY2xlKGMsIHIpCgkJCQl9LAoJCQkJMyAtPiB7CgkJCQkJbGV0IFt6MSwgejIsIHozXSA9IENvbXBsZXgoc2VsZik7CgkJCQkJbGV0IHcgPSAoejMgLSB6MSkgLyAoejIgLSB6MSk7CgkJCQkJbGV0IGMgPSAoejIgLSB6MSkgKiAodyAtICh3LmFicyBeIDIpKSAvICgwSjIgKiB3LmltYWdpbmFyeSkgKyB6MTsKCQkJCQlsZXQgciA9ICh6MSAtIGMpLmFiczsKCQkJCQlDaXJjbGUoYy5yZWFsSW1hZ2luYXJ5LCByKQoJCQkJfQoJCQldKQoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _k = _size_1(_self);
    return _if_3(
      _verticalLine_2(
        _lessThanSign_2(_k, 2n),
        sl.annotateFunction(function () {
          /* Statements */
          return _greaterThanSign_2(_k, 3n);
        }, []),
      ),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "circleThrough");
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _caseOf_2(_k, [
          _hyphenMinusGreaterThanSign_2(
            2n,
            sl.annotateFunction(function () {
              /* Statements */
              let __SplVar3 = _assertIsOfSize_2(_self, 2n);
              let _a = _at_2(__SplVar3, 1n);
              let _b = _at_2(__SplVar3, 2n);
              let _c = _solidus_2(_plusSign_2(_a, _b), 2n);
              let _r = _solidus_2(_euclideanDistance_2(_a, _b), 2n);
              return _Circle_2(_c, _r);
            }, []),
          ),
          _hyphenMinusGreaterThanSign_2(
            3n,
            sl.annotateFunction(function () {
              /* Statements */
              let __SplVar4 = _assertIsOfSize_2(_Complex_1(_self), 3n);
              let _z1 = _at_2(__SplVar4, 1n);
              let _z2 = _at_2(__SplVar4, 2n);
              let _z3 = _at_2(__SplVar4, 3n);
              let _w = _solidus_2(
                _hyphenMinus_2(_z3, _z1),
                _hyphenMinus_2(_z2, _z1),
              );
              let _c = _plusSign_2(
                _solidus_2(
                  _asterisk_2(
                    _hyphenMinus_2(_z2, _z1),
                    _hyphenMinus_2(_w, _circumflexAccent_2(_abs_1(_w), 2n)),
                  ),
                  _asterisk_2(_Complex_2(0.0, 2.0), _imaginary_1(_w)),
                ),
                _z1,
              );
              let _r = _abs_1(_hyphenMinus_2(_z1, _c));
              return _Circle_2(_realImaginary_1(_c), _r);
            }, []),
          ),
        ]);
      }, []),
    );
  }, ["self"]),
], [
  ["isDescartesQuadruple"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zaXplID0gNCAmIHsKCQkJKDIgKiBzZWxmLnNxdWFyZS5zdW0pID0gc2VsZi5zdW0uc3F1YXJlCgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _ampersand_2(
      _equalsSign_2(_size_1(_self), 4n),
      sl.annotateFunction(function () {
        /* Statements */
        return _equalsSign_2(
          _asterisk_2(2n, _sum_1(_square_1(_self))),
          _square_1(_sum_1(_self)),
        );
      }, []),
    );
  }, ["self"]),
], [
  ["unitCircle"],
  ["center"],
  "eyA6Y2VudGVyIHwKCQlDaXJjbGUoY2VudGVyLCAxKQoJfQ==",
  sl.annotateFunction(function (_center) {
    /* Statements */
    return _Circle_2(_center, 1n);
  }, ["center"]),
], [
  ["welzlAlgorithm"],
  ["p", "r"],
  "eyA6cCA6ciB8CgkJKHAuaXNFbXB0eSB8IHsgci5zaXplID0gMyB9KS5pZiB7CgkJCXIuc2l6ZS5jYXNlT2YoWwoJCQkJMCAtPiB7IENpcmNsZShbMCAwXSwgMCkgfSwKCQkJCTEgLT4geyBDaXJjbGUoclsxXSwgMCkgfQoJCQldKSB7CgkJCQlyLmNpcmNsZVRocm91Z2gKCQkJfQoJCX0gewoJCQlsZXQgeCA9IHAuZmlyc3Q7CgkJCWxldCBjID0gd2VsemxBbGdvcml0aG0ocC5hbGxCdXRGaXJzdCwgci5jb3B5KTsKCQkJYy5jb250YWluc1BvaW50KHgpLmlmIHsKCQkJCWMKCQkJfSB7CgkJCQl3ZWx6bEFsZ29yaXRobShwLmFsbEJ1dEZpcnN0LCByICsrIFt4XSkKCQkJfQoJCX0KCX0=",
  sl.annotateFunction(function (_p, _r) {
    /* Statements */
    return _if_3(
      _verticalLine_2(
        _isEmpty_1(_p),
        sl.annotateFunction(function () {
          /* Statements */
          return _equalsSign_2(_size_1(_r), 3n);
        }, []),
      ),
      sl.annotateFunction(function () {
        /* Statements */
        return _caseOf_3(
          _size_1(_r),
          [
            _hyphenMinusGreaterThanSign_2(
              0n,
              sl.annotateFunction(function () {
                /* Statements */
                return _Circle_2([0n, 0n], 0n);
              }, []),
            ),
            _hyphenMinusGreaterThanSign_2(
              1n,
              sl.annotateFunction(function () {
                /* Statements */
                return _Circle_2(_at_2(_r, 1n), 0n);
              }, []),
            ),
          ],
          sl.annotateFunction(function () {
            /* Statements */
            return _circleThrough_1(_r);
          }, []),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _x = _first_1(_p);
        let _c = _welzlAlgorithm_2(_allButFirst_1(_p), _copy_1(_r));
        return _if_3(
          _containsPoint_2(_c, _x),
          sl.annotateFunction(function () {
            /* Statements */
            return _c;
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _welzlAlgorithm_2(
              _allButFirst_1(_p),
              _plusSignPlusSign_2(_r, [_x]),
            );
          }, []),
        );
      }, []),
    );
  }, ["p", "r"]),
], [
  ["welzlAlgorithm"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHAgPSBzZWxmLnNodWZmbGUoc3lzdGVtKTsKCQl3ZWx6bEFsZ29yaXRobShwLCBbXSkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _p = _shuffle_2(_self, _system);
    return _welzlAlgorithm_2(_p, []);
  }, ["self"]),
]]);
_declareType_6("UnitCircle", false, "Circle", ["@Object"], [], null);
_declareMethodList_3(["UnitCircle"], "Circle", [[
  ["randomPoint"],
  ["self", "r"],
  "eyA6c2VsZiA6ciB8CgkJbGV0IHgxID0gbmlsOwoJCWxldCB4MiA9IG5pbDsKCQlsZXQgc3VtID0gbmlsOwoJCXsKCQkJeDEgOj0gci5uZXh0UmFuZG9tRmxvYXQgKiAyIC0gMTsKCQkJeDIgOj0gci5uZXh0UmFuZG9tRmxvYXQgKiAyIC0gMTsKCQkJc3VtIDo9ICh4MSAqIHgxKSArICh4MiAqIHgyKQoJCX0uZG9XaGlsZVRydWUgewoJCQlzdW0gPj0gMQoJCX07CgkJbGV0IHogPSAoeDEgKiB4MSkgLSAoeDIgKiB4Mik7CgkJWwoJCQl6IC8gc3VtLAoJCQkyICogeDEgKiB4MiAvIHN1bQoJCV0KCX0=",
  sl.annotateFunction(function (_self, _r) {
    /* Statements */
    let _x1 = null;
    let _x2 = null;
    let _sum = null;
    _doWhileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        _x1 = _hyphenMinus_2(_asterisk_2(_nextRandomFloat_1(_r), 2n), 1n);
        _x2 = _hyphenMinus_2(_asterisk_2(_nextRandomFloat_1(_r), 2n), 1n);
        return _sum = _plusSign_2(_asterisk_2(_x1, _x1), _asterisk_2(_x2, _x2));
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _greaterThanSignEqualsSign_2(_sum, 1n);
      }, []),
    );
    let _z = _hyphenMinus_2(_asterisk_2(_x1, _x1), _asterisk_2(_x2, _x2));
    return [
      _solidus_2(_z, _sum),
      _solidus_2(_asterisk_2(_asterisk_2(2n, _x1), _x2), _sum),
    ];
  }, ["self", "r"]),
], [
  ["randomPoint"],
  ["self", "r", "shape"],
  "eyA6c2VsZiA6ciA6c2hhcGUgfAoJCXsKCQkJc2VsZi5yYW5kb21Qb2ludChyKQoJCX0gISBzaGFwZQoJfQ==",
  sl.annotateFunction(function (_self, _r, _shape) {
    /* Statements */
    return _exclamationMark_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _randomPoint_2(_self, _r);
      }, []),
      _shape,
    );
  }, ["self", "r", "shape"]),
]]);
_declareMethodList_3(["Void"], "Circle", [[
  ["UnitCircle"],
  [],
  "ewoJCW5ld1VuaXRDaXJjbGUoKQoJfQ==",
  sl.annotateFunction(function () {
    /* Statements */
    return _newUnitCircle_0();
  }, []),
]]);
_declareMethodList_3(["Fraction"], "Circle", [[
  ["fordCircle"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IFtoLCBrXSA9IHNlbGYubnVtZXJhdG9yRGVub21pbmF0b3I7CgkJbGV0IHIgPSAxIC8gKDIgKiBrLnNxdWFyZSk7CgkJQ2lyY2xlKFtoIC8gaywgcl0sIHIpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let __SplVar5 = _assertIsOfSize_2(_numeratorDenominator_1(_self), 2n);
    let _h = _at_2(__SplVar5, 1n);
    let _k = _at_2(__SplVar5, 2n);
    let _r = _solidus_2(1n, _asterisk_2(2n, _square_1(_k)));
    return _Circle_2([_solidus_2(_h, _k), _r], _r);
  }, ["self"]),
]]);
_declareMethodList_3(["List"], "Circle", [[
  ["fordCircle"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2xsZWN0KGZvcmRDaXJjbGUvMSkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _collect_2(_self, _fordCircle_1);
  }, ["self"]),
]]);
_declareMethodList_3(["Circle"], "Circle", [[
  ["circleInversion"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGMgPSBzZWxmLmNlbnRlcjsKCQlsZXQgciA9IHNlbGYucmFkaXVzOwoJCXsgOnUgfAoJCQl1LmlzVmVyeUNsb3NlKGMpLmlmIHsKCQkJCUluZmluaXR5CgkJCX0gewoJCQkJbGV0IHYgPSB1IC0gYzsKCQkJCWxldCB3ID0gdi5ub3JtOwoJCQkJYyArICgoci5zcXVhcmUgKiB2KSAvIHcuc3F1YXJlKQoJCQl9CgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _c = _center_1(_self);
    let _r = _radius_1(_self);
    return sl.annotateFunction(function (_u) {
      /* Statements */
      return _if_3(
        _isVeryClose_2(_u, _c),
        sl.annotateFunction(function () {
          /* Statements */
          return Infinity;
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          let _v = _hyphenMinus_2(_u, _c);
          let _w = _norm_1(_v);
          return _plusSign_2(
            _c,
            _solidus_2(_asterisk_2(_square_1(_r), _v), _square_1(_w)),
          );
        }, []),
      );
    }, ["u"]);
  }, ["self"]),
], [
  ["circleInversion"],
  ["self", "reference"],
  "eyA6c2VsZiA6cmVmZXJlbmNlIHwKCQlsZXQgW3gsIHldID0gc2VsZi5jZW50ZXI7CgkJbGV0IGEgPSBzZWxmLnJhZGl1czsKCQlsZXQgW3gwLCB5MF0gPSByZWZlcmVuY2UuY2VudGVyOwoJCWxldCBrID0gcmVmZXJlbmNlLnJhZGl1czsKCQlsZXQgcyA9IGsuc3F1YXJlIC8gKCh4IC0geDApLnNxdWFyZSArICh5IC0geTApLnNxdWFyZSAtIGEuc3F1YXJlKTsKCQlDaXJjbGUoCgkJCVsKCQkJCXgwICsgKHMgKiAoeCAtIHgwKSksCgkJCQl5MCArIChzICogKHkgLSB5MCkpCgkJCV0sCgkJCXMuYWJzICogYQoJCSkKCX0=",
  sl.annotateFunction(function (_self, _reference) {
    /* Statements */
    let __SplVar6 = _assertIsOfSize_2(_center_1(_self), 2n);
    let _x = _at_2(__SplVar6, 1n);
    let _y = _at_2(__SplVar6, 2n);
    let _a = _radius_1(_self);
    let __SplVar7 = _assertIsOfSize_2(_center_1(_reference), 2n);
    let _x0 = _at_2(__SplVar7, 1n);
    let _y0 = _at_2(__SplVar7, 2n);
    let _k = _radius_1(_reference);
    let _s = _solidus_2(
      _square_1(_k),
      _hyphenMinus_2(
        _plusSign_2(
          _square_1(_hyphenMinus_2(_x, _x0)),
          _square_1(_hyphenMinus_2(_y, _y0)),
        ),
        _square_1(_a),
      ),
    );
    return _Circle_2([
      _plusSign_2(_x0, _asterisk_2(_s, _hyphenMinus_2(_x, _x0))),
      _plusSign_2(_y0, _asterisk_2(_s, _hyphenMinus_2(_y, _y0))),
    ], _asterisk_2(_abs_1(_s), _a));
  }, ["self", "reference"]),
], [
  ["circlePower"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGMgPSBzZWxmLmNlbnRlcjsKCQlsZXQgciA9IHNlbGYucmFkaXVzOwoJCXsgOnUgfAoJCQkodSAtIGMpLm5vcm0uc3F1YXJlIC0gci5zcXVhcmUKCQl9Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _c = _center_1(_self);
    let _r = _radius_1(_self);
    return sl.annotateFunction(function (_u) {
      /* Statements */
      return _hyphenMinus_2(
        _square_1(_norm_1(_hyphenMinus_2(_u, _c))),
        _square_1(_r),
      );
    }, ["u"]);
  }, ["self"]),
]]);
_declareMethodList_3(["List"], "Circle", [[
  ["circleInversion"],
  ["self", "circle"],
  "eyA6c2VsZiA6Y2lyY2xlIHwKCQlsZXQgZi8xID0gY2lyY2xlLmNpcmNsZUludmVyc2lvbjsKCQlzZWxmLmlzVmVjdG9yLmlmIHsKCQkJZihzZWxmKQoJCX0gewoJCQlzZWxmLmNvbGxlY3QoZi8xKQoJCX0KCX0=",
  sl.annotateFunction(function (_self, _circle) {
    /* Statements */
    let _f_1 = _circleInversion_1(_circle);
    sl.splArityCheck(_f_1, 1, "Initializer: _f_1");
    return _if_3(
      _isVector_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _f_1(_self);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _collect_2(_self, _f_1);
      }, []),
    );
  }, ["self", "circle"]),
], [
  ["circlePower"],
  ["self", "circle"],
  "eyA6c2VsZiA6Y2lyY2xlIHwKCQlsZXQgZi8xID0gY2lyY2xlLmNpcmNsZVBvd2VyOwoJCXNlbGYuaXNWZWN0b3IuaWYgewoJCQlmKHNlbGYpCgkJfSB7CgkJCXNlbGYuY29sbGVjdChmLzEpCgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _circle) {
    /* Statements */
    let _f_1 = _circlePower_1(_circle);
    sl.splArityCheck(_f_1, 1, "Initializer: _f_1");
    return _if_3(
      _isVector_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _f_1(_self);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _collect_2(_self, _f_1);
      }, []),
    );
  }, ["self", "circle"]),
]]);
_declareMethodList_3(["Integer", "@SmallInteger"], "Circle", [[
  ["annularSteinerChain"],
  ["n", "c", "r"],
  "eyA6biA6YyA6ciB8CgkJbGV0IHRoZXRhID0gMS4wLnBpIC8gbjsKCQlsZXQgcmhvID0gKHIgKiB0aGV0YS5zaW4pIC8gKDEuMCAtIHRoZXRhLnNpbik7CgkJbGV0IHJyID0gKHRoZXRhLnNlYyArIHRoZXRhLnRhbikuc3F1YXJlICogcjsKCQlbCgkJCUNpcmNsZShjLCByKSwKCQkJQ2lyY2xlKGMsIHJyKSwKCQkJbi5jaXJjbGVQb2ludHMoYywgciArIHJobywgMC4wKQoJCQkuY29sbGVjdCB7IDplYWNoIHwKCQkJCUNpcmNsZShlYWNoLCByaG8pCgkJCX0KCQldLkdlb21ldHJ5Q29sbGVjdGlvbgoJfQ==",
  sl.annotateFunction(function (_n, _c, _r) {
    /* Statements */
    let _theta = _solidus_2(_pi_1(1.0), _n);
    let _rho = _solidus_2(
      _asterisk_2(_r, _sin_1(_theta)),
      _hyphenMinus_2(1.0, _sin_1(_theta)),
    );
    let _rr = _asterisk_2(
      _square_1(_plusSign_2(_sec_1(_theta), _tan_1(_theta))),
      _r,
    );
    return _GeometryCollection_1([
      _Circle_2(_c, _r),
      _Circle_2(_c, _rr),
      _collect_2(
        _circlePoints_4(_n, _c, _plusSign_2(_r, _rho), 0.0),
        sl.annotateFunction(function (_each) {
          /* Statements */
          return _Circle_2(_each, _rho);
        }, ["each"]),
      ),
    ]);
  }, ["n", "c", "r"]),
]]);
_declareMethodList_3(["Float", "@ImplicitFloat"], "Circle", [[
  ["circleInversion"],
  ["self", "circle"],
  "eyA6c2VsZiA6Y2lyY2xlIHwKCQkoc2VsZiA9IEluZmluaXR5KS5pZiB7CgkJCWNpcmNsZS5jZW50ZXIKCQl9IHsKCQkJc2VsZi5lcnJvcignY2lyY2xlSW52ZXJzaW9uPycpCgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _circle) {
    /* Statements */
    return _if_3(
      _equalsSign_2(_self, Infinity),
      sl.annotateFunction(function () {
        /* Statements */
        return _center_1(_circle);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "circleInversion?");
      }, []),
    );
  }, ["self", "circle"]),
]]);
_declareMethodList_3(["Complex"], "Circle", [[
  ["circleInversion"],
  ["self", "circle"],
  "eyA6c2VsZiA6Y2lyY2xlIHwKCQlzZWxmLnJlYWxJbWFnaW5hcnkuY2lyY2xlSW52ZXJzaW9uKGNpcmNsZSkuQ29tcGxleAoJfQ==",
  sl.annotateFunction(function (_self, _circle) {
    /* Statements */
    return _Complex_1(_circleInversion_2(_realImaginary_1(_self), _circle));
  }, ["self", "circle"]),
]]);
