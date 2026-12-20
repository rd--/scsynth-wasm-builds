/*  Requires: CartesianCoordinates  */

_declareType_6(
  "Point",
  false,
  "Point",
  ["@Object", "@Store", "@Equal", "@Geometry", "@CartesianCoordinates"],
  ["coordinates"],
  "List",
);
_declareMethodList_3(["Point"], "Point", [[
  ["boundingBox"],
  ["self"],
  "eyA6c2VsZiB8CgkJeyBzZWxmLmNvb3JkaW5hdGVzIH0gISAyCgl9",
  function (_self) {
    return _exclamationMark_2(function () {
      return _coordinates_1(_self);
    }, 2n);
  },
], [
  ["circleInversion"],
  ["self", "circle"],
  "eyA6c2VsZiA6Y2lyY2xlIHwKCQlzZWxmLmNvb3JkaW5hdGVzLmlzVmVyeUNsb3NlKGNpcmNsZS5jZW50ZXIpLmlmIHsKCQkJSW5maW5pdHkKCQl9IHsKCQkJc2VsZi5jb29yZGluYXRlcy5jaXJjbGVJbnZlcnNpb24oY2lyY2xlKS5Qb2ludAoJCX0KCX0=",
  function (_self, _circle) {
    return _if_3(
      _isVeryClose_2(_coordinates_1(_self), _center_1(_circle)),
      function () {
        return Infinity;
      },
      function () {
        return _Point_1(_circleInversion_2(_coordinates_1(_self), _circle));
      },
    );
  },
], [["edgeCount"], ["self"], "eyA6c2VsZiB8CgkJMAoJfQ==", function (_self) {
  return 0n;
}], [["edgeList"], ["self"], "eyA6c2VsZiB8CgkJW10KCX0=", function (_self) {
  return [];
}], [
  ["isOrigin"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb29yZGluYXRlcy5pc09yaWdpbgoJfQ==",
  function (_self) {
    return _isOrigin_1(_coordinates_1(_self));
  },
], [
  ["midpoint"],
  ["self", "aPoint"],
  "eyA6c2VsZiA6YVBvaW50IHwKCQlQb2ludChbc2VsZi5jb29yZGluYXRlcywgYVBvaW50LmNvb3JkaW5hdGVzXS5taWRwb2ludCkKCX0=",
  function (_self, _aPoint) {
    return _Point_1(
      _midpoint_1([_coordinates_1(_self), _coordinates_1(_aPoint)]),
    );
  },
], [
  ["project"],
  ["self", "projection"],
  "eyA6c2VsZiA6cHJvamVjdGlvbiB8CgkJbGV0IGYvMSA9IHByb2plY3Rpb24udW5hcnlGdW5jdGlvbjsKCQlQb2ludCgKCQkJZihzZWxmLmNvb3JkaW5hdGVzKQoJCSkKCX0=",
  function (_self, _projection) {
    let _f_1 = _unaryFunction_1(_projection);
    sl.splArityCheck(
      _f_1,
      1,
      "Initializer: _f_1",
    );
    return _Point_1(_f_1(_coordinates_1(_self)));
  },
], [
  ["svgFragment"],
  ["self", "options"],
  "eyA6c2VsZiA6b3B0aW9ucyB8CgkJbGV0IHByZWNpc2lvbiA9IG9wdGlvbnNbJ3ByZWNpc2lvbiddOwoJCWxldCBzY2FsZUZhY3RvciA9IG9wdGlvbnNbJ3NjYWxlRmFjdG9yJ107CgkJc2VsZi5pc1BsYW5hci5pZiB7CgkJCSc8Y2lyY2xlIGN4PSIlIiBjeT0iJSIgcj0iJSIgLz4nLmZvcm1hdChbCgkJCQlzZWxmLmNvb3JkaW5hdGVzWzFdLmRlY2ltYWxTdHJpbmdUb1NjYWxlKHByZWNpc2lvbiksCgkJCQlzZWxmLmNvb3JkaW5hdGVzWzJdLmRlY2ltYWxTdHJpbmdUb1NjYWxlKHByZWNpc2lvbiksCgkJCQkoMC41IC8gc2NhbGVGYWN0b3IpLmRlY2ltYWxTdHJpbmdUb1NjYWxlKHByZWNpc2lvbikKCQkJXSkKCQl9IHsKCQkJc2VsZi5lcnJvcignc3ZnRnJhZ21lbnQ6IG5vdCBwbGFuYXInKQoJCX0KCX0=",
  function (_self, _options) {
    let _precision = _at_2(_options, "precision");
    let _scaleFactor = _at_2(_options, "scaleFactor");
    return _if_3(_isPlanar_1(_self), function () {
      return _format_2('<circle cx="%" cy="%" r="%" />', [
        _decimalStringToScale_2(_at_2(_coordinates_1(_self), 1n), _precision),
        _decimalStringToScale_2(_at_2(_coordinates_1(_self), 2n), _precision),
        _decimalStringToScale_2(_solidus_2(0.5, _scaleFactor), _precision),
      ]);
    }, function () {
      return _error_2(_self, "svgFragment: not planar");
    });
  },
], [
  ["vertexCoordinates"],
  ["self"],
  "eyA6c2VsZiB8CgkJW3NlbGYuY29vcmRpbmF0ZXNdCgl9",
  function (_self) {
    return [_coordinates_1(_self)];
  },
]]);
_declareMethodList_3(["List"], "Point", [[
  ["Point"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5hdFZlY3Rvck9yRWxlbWVudHdpc2UgeyA6ZWFjaCB8CgkJCXVuY2hlY2tlZFBvaW50KGVhY2gpCgkJfQoJfQ==",
  function (_self) {
    return _atVectorOrElementwise_2(_self, function (_each) {
      return _uncheckedPoint_1(_each);
    });
  },
], [
  ["anglePath"],
  ["angles", "distances", "origin", "initialAngle"],
  "eyA6YW5nbGVzIDpkaXN0YW5jZXMgOm9yaWdpbiA6aW5pdGlhbEFuZ2xlIHwKCQlsZXQgYW5zd2VyID0gW29yaWdpbl07CgkJbGV0IHRoZXRhID0gaW5pdGlhbEFuZ2xlOwoJCWxldCBwID0gb3JpZ2luOwoJCWFuZ2xlcy53aXRoSW5kZXhEbyB7IDplYWNoIDppbmRleCB8CgkJCWxldCByID0gZGlzdGFuY2VzLmF0V3JhcChpbmRleCk7CgkJCXRoZXRhIDo9ICh0aGV0YSArIGVhY2gpICUgMi5waTsKCQkJcCA6PSBwICsgKHRoZXRhLmFuZ2xlVmVjdG9yICogcik7CgkJCWFuc3dlci5hZGQhKHApCgkJfTsKCQlhbnN3ZXIKCX0=",
  function (_angles, _distances, _origin, _initialAngle) {
    let _answer = [_origin];
    let _theta = _initialAngle;
    let _p = _origin;
    _withIndexDo_2(_angles, function (_each, _index) {
      let _r = _atWrap_2(_distances, _index);
      _theta = _percentSign_2(_plusSign_2(_theta, _each), _pi_1(2n));
      _p = _plusSign_2(_p, _asterisk_2(_angleVector_1(_theta), _r));
      return _addInPlace_2(_answer, _p);
    });
    return _answer;
  },
], [
  ["anglePath"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5hbmdsZVBhdGgoWzFdLCBbMCAwXSwgMCkKCX0=",
  function (_self) {
    return _anglePath_4(_self, [1n], [0n, 0n], 0n);
  },
], [
  ["coordinateBoundingBox"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IG1pbmltdW0gPSBzZWxmLmFueU9uZS5jb3B5OwoJCWxldCBtYXhpbXVtID0gbWluaW11bS5jb3B5OwoJCXNlbGYuZG8geyA6ZWFjaCB8CgkJCWVhY2gud2l0aEluZGV4RG8geyA6biA6aSB8CgkJCQkobiA8IG1pbmltdW1baV0pLmlmVHJ1ZSB7CgkJCQkJbWluaW11bVtpXSA6PSBuCgkJCQl9OwoJCQkJKG4gPiBtYXhpbXVtW2ldKS5pZlRydWUgewoJCQkJCW1heGltdW1baV0gOj0gbgoJCQkJfQoJCQl9CgkJfTsKCQlbbWluaW11bSwgbWF4aW11bV0KCX0=",
  function (_self) {
    let _minimum = _copy_1(_anyOne_1(_self));
    let _maximum = _copy_1(_minimum);
    _do_2(_self, function (_each) {
      return _withIndexDo_2(_each, function (_n, _i) {
        _ifTrue_2(_lessThanSign_2(_n, _at_2(_minimum, _i)), function () {
          return _putInPlace_3(_minimum, _i, _n);
        });
        return _ifTrue_2(
          _greaterThanSign_2(_n, _at_2(_maximum, _i)),
          function () {
            return _putInPlace_3(_maximum, _i, _n);
          },
        );
      });
    });
    return [_minimum, _maximum];
  },
], [
  ["coordinateBounds"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb29yZGluYXRlQm91bmRpbmdCb3gudHJhbnNwb3NlCgl9",
  function (_self) {
    return _transpose_1(_coordinateBoundingBox_1(_self));
  },
], [
  ["coordinates"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZgoJfQ==",
  function (_self) {
    return _self;
  },
], [
  ["counterClockwiseVectorAngle"],
  ["u", "v"],
  "eyA6dSA6diB8CgkJbGV0IHRoZXRhID0gc2lnbmVkVmVjdG9yQW5nbGUodSwgdik7CgkJKHRoZXRhIDwgMCkuaWYgewoJCQl0aGV0YSArIDIucGkKCQl9IHsKCQkJdGhldGEKCQl9Cgl9",
  function (_u, _v) {
    let _theta = _signedVectorAngle_2(_u, _v);
    return _if_3(_lessThanSign_2(_theta, 0n), function () {
      return _plusSign_2(_theta, _pi_1(2n));
    }, function () {
      return _theta;
    });
  },
], [
  ["findShortestTour"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZgoJCS5kaXN0YW5jZU1hdHJpeAoJCS5oZWxkS2FycEFsZ29yaXRobQoJfQ==",
  function (_self) {
    return _heldKarpAlgorithm_1(_distanceMatrix_1(_self));
  },
], [
  ["isOrigin"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5hbGxTYXRpc2Z5KGlzWmVyby8xKQoJfQ==",
  function (_self) {
    return _allSatisfy_2(_self, _isZero_1);
  },
], [
  ["lineEquation"],
  ["p1", "p2"],
  "eyA6cDEgOnAyIHwKCQlsZXQgW3gxLCB5MV0gPSBwMTsKCQlsZXQgW3gyLCB5Ml0gPSBwMjsKCQlsZXQgYSA9IHkyIC0geTE7CgkJbGV0IGIgPSB4MSAtIHgyOwoJCWxldCBjID0gKHkxICogKHgyIC0geDEpKSAtICh4MSAqICh5MiAtIHkxKSk7CgkJbGV0IGUgPSBbYSwgYiwgY107CgkJZS5hbGxTYXRpc2Z5KGlzSW50ZWdlclZhbHVlZE51bWJlci8xKS5pZiB7CgkJCWUgLyBlLmdjZAoJCX0gewoJCQllCgkJfQoJfQ==",
  function (_p1, _p2) {
    let __SplVar1 = _assertIsOfSize_2(_p1, 2n);
    let _x1 = _at_2(__SplVar1, 1n);
    let _y1 = _at_2(__SplVar1, 2n);
    let __SplVar2 = _assertIsOfSize_2(_p2, 2n);
    let _x2 = _at_2(__SplVar2, 1n);
    let _y2 = _at_2(__SplVar2, 2n);
    let _a = _hyphenMinus_2(_y2, _y1);
    let _b = _hyphenMinus_2(_x1, _x2);
    let _c = _hyphenMinus_2(
      _asterisk_2(_y1, _hyphenMinus_2(_x2, _x1)),
      _asterisk_2(_x1, _hyphenMinus_2(_y2, _y1)),
    );
    let _e = [_a, _b, _c];
    return _if_3(_allSatisfy_2(_e, _isIntegerValuedNumber_1), function () {
      return _solidus_2(_e, _gcd_1(_e));
    }, function () {
      return _e;
    });
  },
], [
  ["lineEquationPolynomial"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IFthLCBiLCBjXSA9IHNlbGY7CgkJbGV0IG0gPSAwIC0gKGMgLyBiKTsKCQlsZXQgeSA9IDAgLSAoYSAvIGIpOwoJCVVuaXZhcmlhdGVQb2x5bm9taWFsKFttLCB5XSkKCX0=",
  function (_self) {
    let __SplVar3 = _assertIsOfSize_2(_self, 3n);
    let _a = _at_2(__SplVar3, 1n);
    let _b = _at_2(__SplVar3, 2n);
    let _c = _at_2(__SplVar3, 3n);
    let _m = _hyphenMinus_2(0n, _solidus_2(_c, _b));
    let _y = _hyphenMinus_2(0n, _solidus_2(_a, _b));
    return _UnivariatePolynomial_1([_m, _y]);
  },
], [
  ["lineLineIntersection"],
  ["l1", "l2"],
  "eyA6bDEgOmwyIHwKCQlsZXQgW3AxLCBwMl0gPSBsMTsKCQlsZXQgW3AzLCBwNF0gPSBsMjsKCQlsZXQgW3gxLCB5MV0gPSBwMTsKCQlsZXQgW3gyLCB5Ml0gPSBwMjsKCQlsZXQgW3gzLCB5M10gPSBwMzsKCQlsZXQgW3g0LCB5NF0gPSBwNDsKCQlsZXQgYTEgPSB5MiAtIHkxOwoJCWxldCBiMSA9IHgxIC0geDI7CgkJbGV0IGMxID0gKGExICogeDEpICsgKGIxICogeTEpOwoJCWxldCBhMiA9IHk0IC0geTM7CgkJbGV0IGIyID0geDMgLSB4NDsKCQlsZXQgYzIgPSAoYTIgKiB4MykgKyAoYjIgKiB5Myk7CgkJbGV0IGRlbHRhID0gKGExICogYjIpIC0gKGEyICogYjEpOwoJCVsKCQkJKChiMiAqIGMxKSAtIChiMSAqIGMyKSkgLyBkZWx0YSwKCQkJKChhMSAqIGMyKSAtIChhMiAqIGMxKSkgLyBkZWx0YQoJCV0KCX0=",
  function (_l1, _l2) {
    let __SplVar4 = _assertIsOfSize_2(_l1, 2n);
    let _p1 = _at_2(__SplVar4, 1n);
    let _p2 = _at_2(__SplVar4, 2n);
    let __SplVar5 = _assertIsOfSize_2(_l2, 2n);
    let _p3 = _at_2(__SplVar5, 1n);
    let _p4 = _at_2(__SplVar5, 2n);
    let __SplVar6 = _assertIsOfSize_2(_p1, 2n);
    let _x1 = _at_2(__SplVar6, 1n);
    let _y1 = _at_2(__SplVar6, 2n);
    let __SplVar7 = _assertIsOfSize_2(_p2, 2n);
    let _x2 = _at_2(__SplVar7, 1n);
    let _y2 = _at_2(__SplVar7, 2n);
    let __SplVar8 = _assertIsOfSize_2(_p3, 2n);
    let _x3 = _at_2(__SplVar8, 1n);
    let _y3 = _at_2(__SplVar8, 2n);
    let __SplVar9 = _assertIsOfSize_2(_p4, 2n);
    let _x4 = _at_2(__SplVar9, 1n);
    let _y4 = _at_2(__SplVar9, 2n);
    let _a1 = _hyphenMinus_2(_y2, _y1);
    let _b1 = _hyphenMinus_2(_x1, _x2);
    let _c1 = _plusSign_2(_asterisk_2(_a1, _x1), _asterisk_2(_b1, _y1));
    let _a2 = _hyphenMinus_2(_y4, _y3);
    let _b2 = _hyphenMinus_2(_x3, _x4);
    let _c2 = _plusSign_2(_asterisk_2(_a2, _x3), _asterisk_2(_b2, _y3));
    let _delta = _hyphenMinus_2(_asterisk_2(_a1, _b2), _asterisk_2(_a2, _b1));
    return [
      _solidus_2(
        _hyphenMinus_2(_asterisk_2(_b2, _c1), _asterisk_2(_b1, _c2)),
        _delta,
      ),
      _solidus_2(
        _hyphenMinus_2(_asterisk_2(_a1, _c2), _asterisk_2(_a2, _c1)),
        _delta,
      ),
    ];
  },
], [
  ["linePlaneIntersection"],
  ["p0", "n", "l0", "l"],
  "eyA6cDAgOm4gOmwwIDpsIHwKCQlsZXQgbG4gPSBsLmRvdChuKTsKCQlsbi5pc1ZlcnlDbG9zZSgwKS5pZiB7CgkJCW5pbAoJCX0gewoJCQlsZXQgZCA9IChwMCAtIGwwKS5kb3QobikgLyBsbjsKCQkJbDAgKyAobCAqIGQpCgkJfQoJfQ==",
  function (_p0, _n, _l0, _l) {
    let _ln = _dot_2(_l, _n);
    return _if_3(_isVeryClose_2(_ln, 0n), function () {
      return null;
    }, function () {
      let _d = _solidus_2(_dot_2(_hyphenMinus_2(_p0, _l0), _n), _ln);
      return _plusSign_2(_l0, _asterisk_2(_l, _d));
    });
  },
], [
  ["midpoint"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IFt1LCB2XSA9IHNlbGY7CgkJdSArICgodiAtIHUpIC8gMikKCX0=",
  function (_self) {
    let __SplVar10 = _assertIsOfSize_2(_self, 2n);
    let _u = _at_2(__SplVar10, 1n);
    let _v = _at_2(__SplVar10, 2n);
    return _plusSign_2(_u, _solidus_2(_hyphenMinus_2(_v, _u), 2n));
  },
], [
  ["perpendicularBisector"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IFt1LCB2XSA9IHNlbGY7CgkJbGV0IG0gPSAwLjUucGkucm90YXRpb25NYXRyaXg7CgkJSW5maW5pdGVMaW5lKAoJCQlbdSB2XS5taWRwb2ludCwKCQkJKHYgLSB1KS5kb3QobSkKCQkpCgl9",
  function (_self) {
    let __SplVar11 = _assertIsOfSize_2(_self, 2n);
    let _u = _at_2(__SplVar11, 1n);
    let _v = _at_2(__SplVar11, 2n);
    let _m = _rotationMatrix_1(_pi_1(0.5));
    return _InfiniteLine_2(
      _midpoint_1([_u, _v]),
      _dot_2(_hyphenMinus_2(_v, _u), _m),
    );
  },
], [
  ["planarAngle"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IFtxMSwgcCwgcTJdID0gc2VsZjsKCQlsZXQgW3gxLCB5MV0gPSBxMTsKCQlsZXQgW3gwLCB5MF0gPSBwOwoJCWxldCBbeDIsIHkyXSA9IHEyOwoJCWxldCBhID0gKHgxIC0geDApICogKHgyIC0geDApOwoJCWxldCBiID0gKHkxIC0geTApICogKHkyIC0geTApOwoJCWxldCBjID0gKHgxIC0geDApLnNxdWFyZSArICh5MSAtIHkwKS5zcXVhcmU7CgkJbGV0IGQgPSAoeDIgLSB4MCkuc3F1YXJlICsgKHkyIC0geTApLnNxdWFyZTsKCQlsZXQgZSA9IChhICsgYikgLyAoYy5zcXJ0ICogZC5zcXJ0KTsKCQllLmFyY0NvcwoJfQ==",
  function (_self) {
    let __SplVar12 = _assertIsOfSize_2(_self, 3n);
    let _q1 = _at_2(__SplVar12, 1n);
    let _p = _at_2(__SplVar12, 2n);
    let _q2 = _at_2(__SplVar12, 3n);
    let __SplVar13 = _assertIsOfSize_2(_q1, 2n);
    let _x1 = _at_2(__SplVar13, 1n);
    let _y1 = _at_2(__SplVar13, 2n);
    let __SplVar14 = _assertIsOfSize_2(_p, 2n);
    let _x0 = _at_2(__SplVar14, 1n);
    let _y0 = _at_2(__SplVar14, 2n);
    let __SplVar15 = _assertIsOfSize_2(_q2, 2n);
    let _x2 = _at_2(__SplVar15, 1n);
    let _y2 = _at_2(__SplVar15, 2n);
    let _a = _asterisk_2(_hyphenMinus_2(_x1, _x0), _hyphenMinus_2(_x2, _x0));
    let _b = _asterisk_2(_hyphenMinus_2(_y1, _y0), _hyphenMinus_2(_y2, _y0));
    let _c = _plusSign_2(
      _square_1(_hyphenMinus_2(_x1, _x0)),
      _square_1(_hyphenMinus_2(_y1, _y0)),
    );
    let _d = _plusSign_2(
      _square_1(_hyphenMinus_2(_x2, _x0)),
      _square_1(_hyphenMinus_2(_y2, _y0)),
    );
    let _e = _solidus_2(
      _plusSign_2(_a, _b),
      _asterisk_2(_sqrt_1(_c), _sqrt_1(_d)),
    );
    return _arcCos_1(_e);
  },
], [
  ["pointLineDistance"],
  ["aLine", "aPoint"],
  "eyA6YUxpbmUgOmFQb2ludCB8CgkJbGV0IFtwMSwgcDJdID0gYUxpbmU7CgkJbGV0IHAwID0gYVBvaW50OwoJCShwMC5zaXplID0gMikuaWYgewoJCQkoMiAqIFtwMCwgcDEsIHAyXS5zaG9lbGFjZUZvcm11bGEpLmFicyAvIHAxLmV1Y2xpZGVhbkRpc3RhbmNlKHAyKS5hYnMKCQl9IHsKCQkJKHAwIC0gcDEpLmNyb3NzKHAwIC0gcDIpLm5vcm0gLyAocDIgLSBwMSkubm9ybQoJCX0KCX0=",
  function (_aLine, _aPoint) {
    let __SplVar16 = _assertIsOfSize_2(_aLine, 2n);
    let _p1 = _at_2(__SplVar16, 1n);
    let _p2 = _at_2(__SplVar16, 2n);
    let _p0 = _aPoint;
    return _if_3(_equalsSign_2(_size_1(_p0), 2n), function () {
      return _solidus_2(
        _abs_1(_asterisk_2(2n, _shoelaceFormula_1([_p0, _p1, _p2]))),
        _abs_1(_euclideanDistance_2(_p1, _p2)),
      );
    }, function () {
      return _solidus_2(
        _norm_1(_cross_2(_hyphenMinus_2(_p0, _p1), _hyphenMinus_2(_p0, _p2))),
        _norm_1(_hyphenMinus_2(_p2, _p1)),
      );
    });
  },
], [
  ["pointLineNearest"],
  ["l", "p"],
  "eyA6bCA6cCB8CgkJbGV0IFthLCBiXSA9IGw7CgkJbGV0IHUgPSBwIC0gYTsKCQlsZXQgdiA9IGIgLSBhOwoJCWxldCByID0gcHJvamVjdGlvbih1LCB2KTsKCQlhICsgcgoJfQ==",
  function (_l, _p) {
    let __SplVar17 = _assertIsOfSize_2(_l, 2n);
    let _a = _at_2(__SplVar17, 1n);
    let _b = _at_2(__SplVar17, 2n);
    let _u = _hyphenMinus_2(_p, _a);
    let _v = _hyphenMinus_2(_b, _a);
    let _r = _projection_2(_u, _v);
    return _plusSign_2(_a, _r);
  },
], [
  ["pointLineSegmentNearest"],
  ["l", "p"],
  "eyA6bCA6cCB8CgkJbGV0IFthLCBiXSA9IGw7CgkJbGV0IGQgPSBhLmV1Y2xpZGVhbkRpc3RhbmNlKGIpOwoJCShkID0gMCkuaWYgewoJCQlhCgkJfSB7CgkJCWxldCB1ID0gcCAtIGE7CgkJCWxldCB2ID0gYiAtIGE7CgkJCWxldCByID0gcHJvamVjdGlvbih1LCB2KTsKCQkJbGV0IHQgPSB2LnVuc2lnbmVkVmVjdG9yQW5nbGUocik7CgkJCSh0IH4gMS5waSkuaWYgewoJCQkJYQoJCQl9IHsKCQkJCWxldCBpID0gYSArIHI7CgkJCQkoYS5ldWNsaWRlYW5EaXN0YW5jZShpKSA+IGQpLmlmIHsKCQkJCQliCgkJCQl9IHsKCQkJCQlpCgkJCQl9CgkJCX0KCQl9Cgl9",
  function (_l, _p) {
    let __SplVar18 = _assertIsOfSize_2(_l, 2n);
    let _a = _at_2(__SplVar18, 1n);
    let _b = _at_2(__SplVar18, 2n);
    let _d = _euclideanDistance_2(_a, _b);
    return _if_3(_equalsSign_2(_d, 0n), function () {
      return _a;
    }, function () {
      let _u = _hyphenMinus_2(_p, _a);
      let _v = _hyphenMinus_2(_b, _a);
      let _r = _projection_2(_u, _v);
      let _t = _unsignedVectorAngle_2(_v, _r);
      return _if_3(_tilde_2(_t, _pi_1(1n)), function () {
        return _a;
      }, function () {
        let _i = _plusSign_2(_a, _r);
        return _if_3(
          _greaterThanSign_2(_euclideanDistance_2(_a, _i), _d),
          function () {
            return _b;
          },
          function () {
            return _i;
          },
        );
      });
    });
  },
], [
  ["polylineArcLength"],
  ["p"],
  "eyA6cCB8CgkJcC5hZGphY2VudFBhaXJzQ29sbGVjdChldWNsaWRlYW5EaXN0YW5jZS8yKS5zdW0KCX0=",
  function (_p) {
    return _sum_1(_adjacentPairsCollect_2(_p, _euclideanDistance_2));
  },
], [
  ["shoelaceFormula"],
  ["p"],
  "eyA6cCB8CgkJbGV0IG4gPSBwLnNpemU7CgkJbGV0IGEgPSAwOwoJCTEudG9EbyhuKSB7IDppIHwKCQkJbGV0IGogPSAoaSA9IG4pLmlmIHsgMSB9IHsgaSArIDF9OwoJCQlsZXQgZCA9IChwW2ldWzFdICogcFtqXVsyXSkgLSAocFtqXVsxXSAqIHBbaV1bMl0pOwoJCQlhIDo9IGEgKyBkCgkJfTsKCQlhIC8gMgoJfQ==",
  function (_p) {
    let _n = _size_1(_p);
    let _a = 0n;
    _toDo_3(1n, _n, function (_i) {
      let _j = _if_3(_equalsSign_2(_i, _n), function () {
        return 1n;
      }, function () {
        return _plusSign_2(_i, 1n);
      });
      let _d = _hyphenMinus_2(
        _asterisk_2(_at_2(_at_2(_p, _i), 1n), _at_2(_at_2(_p, _j), 2n)),
        _asterisk_2(_at_2(_at_2(_p, _j), 1n), _at_2(_at_2(_p, _i), 2n)),
      );
      return _a = _plusSign_2(_a, _d);
    });
    return _solidus_2(_a, 2n);
  },
], [
  ["signedVectorAngle"],
  ["u", "v"],
  "eyA6dSA6diB8CgkJbGV0IFt1MSwgdTJdID0gdTsKCQlsZXQgW3YxLCB2Ml0gPSB2OwoJCWxldCBhID0gKHUxICogdjIpIC0gKHUyICogdjEpOwoJCWxldCBiID0gKHUxICogdjEpICsgKHUyICogdjIpOwoJCWF0YW4yKGEsIGIpCgl9",
  function (_u, _v) {
    let __SplVar19 = _assertIsOfSize_2(_u, 2n);
    let _u1 = _at_2(__SplVar19, 1n);
    let _u2 = _at_2(__SplVar19, 2n);
    let __SplVar20 = _assertIsOfSize_2(_v, 2n);
    let _v1 = _at_2(__SplVar20, 1n);
    let _v2 = _at_2(__SplVar20, 2n);
    let _a = _hyphenMinus_2(_asterisk_2(_u1, _v2), _asterisk_2(_u2, _v1));
    let _b = _plusSign_2(_asterisk_2(_u1, _v1), _asterisk_2(_u2, _v2));
    return _atan2_2(_a, _b);
  },
], [
  ["slopeInterceptForm"],
  ["p", "q"],
  "eyA6cCA6cSB8CgkJbGV0IFt4MSwgeTFdID0gcDsKCQlsZXQgW3gyLCB5Ml0gPSBxOwoJCWxldCBtID0gKHkyIC0geTEpIC8gKHgyIC0geDEpOwoJCWxldCBjID0geTEgLSAobSAqIHgxKTsKCQlbbSwgY10KCX0=",
  function (_p, _q) {
    let __SplVar21 = _assertIsOfSize_2(_p, 2n);
    let _x1 = _at_2(__SplVar21, 1n);
    let _y1 = _at_2(__SplVar21, 2n);
    let __SplVar22 = _assertIsOfSize_2(_q, 2n);
    let _x2 = _at_2(__SplVar22, 1n);
    let _y2 = _at_2(__SplVar22, 2n);
    let _m = _solidus_2(_hyphenMinus_2(_y2, _y1), _hyphenMinus_2(_x2, _x1));
    let _c = _hyphenMinus_2(_y1, _asterisk_2(_m, _x1));
    return [_m, _c];
  },
], [
  ["sortCounterClockwise"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGsgPSBzZWxmLnNpemU7CgkJKGsgPD0gMikuaWYgewoJCQlzZWxmCgkJfSB7CgkJCWxldCBbY3gsIGN5XSA9IHNlbGYuYXJpdGhtZXRpY01lYW47CgkJCXNlbGYuc29ydE9uIHsgOnAgfAoJCQkJbGV0IFtweCwgcHldID0gcDsKCQkJCVsKCQkJCQlhdGFuMihweSAtIGN5LCBweCAtIGN4KSwKCQkJCQkocHggLSBjeCkuc3F1YXJlICsgKHB5IC0gY3kpLnNxdWFyZQoJCQkJXQoJCQl9CgkJfQoJfQ==",
  function (_self) {
    let _k = _size_1(_self);
    return _if_3(_lessThanSignEqualsSign_2(_k, 2n), function () {
      return _self;
    }, function () {
      let __SplVar23 = _assertIsOfSize_2(_arithmeticMean_1(_self), 2n);
      let _cx = _at_2(__SplVar23, 1n);
      let _cy = _at_2(__SplVar23, 2n);
      return _sortOn_2(_self, function (_p) {
        let __SplVar24 = _assertIsOfSize_2(_p, 2n);
        let _px = _at_2(__SplVar24, 1n);
        let _py = _at_2(__SplVar24, 2n);
        return [
          _atan2_2(_hyphenMinus_2(_py, _cy), _hyphenMinus_2(_px, _cx)),
          _plusSign_2(
            _square_1(_hyphenMinus_2(_px, _cx)),
            _square_1(_hyphenMinus_2(_py, _cy)),
          ),
        ];
      });
    });
  },
], [
  ["unsignedVectorAngle"],
  ["u", "v"],
  "eyA6dSA6diB8CgkJKHUuaXNWZWN0b3IgJiB7IHYuaXNWZWN0b3IgfSkuaWYgewoJCQkodS5kb3QodikgLyAodS5ub3JtICogdi5ub3JtKSkuYXJjQ29zCgkJfSB7CgkJCXNlbGYuZXJyb3IoJ0xpc3Q+PnVuc2lnbmVkVmVjdG9yQW5nbGU6IG5vdCB2ZWN0b3JzJykKCQl9Cgl9",
  function (_u, _v) {
    return _if_3(
      _ampersand_2(_isVector_1(_u), function () {
        return _isVector_1(_v);
      }),
      function () {
        return _arcCos_1(
          _solidus_2(_dot_2(_u, _v), _asterisk_2(_norm_1(_u), _norm_1(_v))),
        );
      },
      function () {
        return _error_2(_self, "List>>unsignedVectorAngle: not vectors");
      },
    );
  },
], [
  ["vectorAngle"],
  ["u", "v", "rule"],
  "eyA6dSA6diA6cnVsZSB8CgkJcnVsZS5jYXNlT2YoCgkJCVsKCQkJCSdDb3VudGVyQ2xvY2t3aXNlJyAtPiB7IGNvdW50ZXJDbG9ja3dpc2VWZWN0b3JBbmdsZSh1LCB2KSB9LAoJCQkJJ1NpZ25lZCcgLT4geyBzaWduZWRWZWN0b3JBbmdsZSh1LCB2KSB9LAoJCQkJJ1Vuc2lnbmVkJyAtPiB7IHVuc2lnbmVkVmVjdG9yQW5nbGUodSwgdikgfQoJCQldCgkJKQoJfQ==",
  function (_u, _v, _rule) {
    return _caseOf_2(_rule, [
      _hyphenMinusGreaterThanSign_2("CounterClockwise", function () {
        return _counterClockwiseVectorAngle_2(_u, _v);
      }),
      _hyphenMinusGreaterThanSign_2("Signed", function () {
        return _signedVectorAngle_2(_u, _v);
      }),
      _hyphenMinusGreaterThanSign_2("Unsigned", function () {
        return _unsignedVectorAngle_2(_u, _v);
      }),
    ]);
  },
]]);
_declareMethodList_3(["Association"], "Point", [[
  ["planarAngle"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHAgPSBzZWxmLmtleTsKCQlsZXQgW3ExLCBxMl0gPSBzZWxmLnZhbHVlOwoJCWNvdW50ZXJDbG9ja3dpc2VWZWN0b3JBbmdsZShxMSAtIHAsIHEyIC0gcCkKCX0=",
  function (_self) {
    let _p = _key_1(_self);
    let __SplVar25 = _assertIsOfSize_2(_value_1(_self), 2n);
    let _q1 = _at_2(__SplVar25, 1n);
    let _q2 = _at_2(__SplVar25, 2n);
    return _counterClockwiseVectorAngle_2(
      _hyphenMinus_2(_q1, _p),
      _hyphenMinus_2(_q2, _p),
    );
  },
]]);
_declareMethodList_3(["CartesianCoordinates"], "Point", [[
  ["Point"],
  ["self"],
  "eyA6c2VsZiB8CgkJUG9pbnQoc2VsZi5jb29yZGluYXRlcykKCX0=",
  function (_self) {
    return _Point_1(_coordinates_1(_self));
  },
]]);
_declareMethodList_3(["Record"], "Point", [[
  ["Point"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5DYXJ0ZXNpYW5Db29yZGluYXRlcy5Qb2ludAoJfQ==",
  function (_self) {
    return _Point_1(_CartesianCoordinates_1(_self));
  },
]]);
_declareMethodList_3(["Tuple"], "Point", [[
  ["Point"],
  ["self"],
  "eyA6c2VsZiB8CgkJUG9pbnQoc2VsZi5MaXN0KQoJfQ==",
  function (_self) {
    return _Point_1(_List_1(_self));
  },
], [
  ["coordinates"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5MaXN0Cgl9",
  function (_self) {
    return _List_1(_self);
  },
]]);
_declareMethodList_3(["Integer"], "Point", [[
  ["circlePoints"],
  ["n", "o", "r", "theta"],
  "eyA6biA6byA6ciA6dGhldGEgfAoJCWxldCBtID0gMi4wLnBpIC8gbjsKCQkwLjAudG8obiAtIDEuMCkuY29sbGVjdCB7IDppIHwKCQkJbyArIFtyLCB0aGV0YSArIChpICogbSldLmZyb21Qb2xhckNvb3JkaW5hdGVzCgkJfQoJfQ==",
  function (_n, _o, _r, _theta) {
    let _m = _solidus_2(_pi_1(2.0), _n);
    return _collect_2(_to_2(0.0, _hyphenMinus_2(_n, 1.0)), function (_i) {
      return _plusSign_2(
        _o,
        _fromPolarCoordinates_1([_r, _plusSign_2(_theta, _asterisk_2(_i, _m))]),
      );
    });
  },
], [
  ["circlePoints"],
  ["n", "o", "r"],
  "eyA6biA6byA6ciB8CgkJbGV0IHRoZXRhID0gKDEuMCAvIG4pLnBpIC0gMC41LnBpOwoJCW4uY2lyY2xlUG9pbnRzKG8sIHIsIHRoZXRhKQoJfQ==",
  function (_n, _o, _r) {
    let _theta = _hyphenMinus_2(_pi_1(_solidus_2(1.0, _n)), _pi_1(0.5));
    return _circlePoints_4(_n, _o, _r, _theta);
  },
], [
  ["hexagonalSpiralPoints"],
  ["n"],
  "eyA6biB8CgkJbGV0IG0gPSBuIC8vIDZMICsgMUw7CgkJbGV0IGwgPSAwTC50b0NvbGxlY3QobSkgeyA6aSB8CgkJCWkgKyBbMUwgMUwgMUwgMUwgMkwgMUxdCgkJfS5jYXRlbmF0ZS5maXJzdChuKTsKCQlsZXQgYSA9IGwuY29sbGVjdCB7IDppIHwKCQkJWzYwLmRlZ3JlZV0gKysgTGlzdChpIC0gMUwsIDAuMCkKCQl9LmNhdGVuYXRlOwoJCWxldCBkID0gTGlzdChhLnNpemUsIDEuMCk7CgkJYW5nbGVQYXRoKGEsIGQsIFswLjAgMC4wXSwgMC4wKQoJfQ==",
  function (_n) {
    let _m = _plusSign_2(_solidusSolidus_2(_n, 6n), 1n);
    let _l = _first_2(
      _catenate_1(_toCollect_3(0n, _m, function (_i) {
        return _plusSign_2(_i, [1n, 1n, 1n, 1n, 2n, 1n]);
      })),
      _n,
    );
    let _a = _catenate_1(_collect_2(_l, function (_i) {
      return _plusSignPlusSign_2(
        [_degree_1(60n)],
        _List_2(_hyphenMinus_2(_i, 1n), 0.0),
      );
    }));
    let _d = _List_2(_size_1(_a), 1.0);
    return _anglePath_4(_a, _d, [0.0, 0.0], 0.0);
  },
], [
  ["spherePoints"],
  ["n", "r"],
  "eyA6biA6ciB8CgkJbGV0IGEgPSAoNC5waSAqIHIuc3F1YXJlKSAvIG47CgkJbGV0IGQgPSBhLnNxcnQ7CgkJbGV0IG1UaGV0YSA9ICgxLnBpIC8gZCkucm91bmQ7CgkJbGV0IGRUaGV0YSA9IDEucGkgLyBtVGhldGE7CgkJbGV0IGRQaGkgPSBhIC8gZFRoZXRhOwoJCWxldCBhbnN3ZXIgPSBbXTsKCQkwLnRvRG8obVRoZXRhIC0gMSkgeyA6bSB8CgkJCWxldCB0aGV0YSA9IChtICsgMC41KS5waSAvIG1UaGV0YTsKCQkJbGV0IG1QaGkgPSAoMi5waSAqIHRoZXRhLnNpbiAvIGRQaGkpLnJvdW5kOwoJCQkwLnRvRG8obVBoaSAtIDEpIHsgOm4gfAoJCQkJbGV0IHBoaSA9ICgyLnBpICogbikgLyBtUGhpOwoJCQkJYW5zd2VyLmFkZCEoCgkJCQkJWwoJCQkJCQl0aGV0YS5zaW4gKiBwaGkuY29zLAoJCQkJCQl0aGV0YS5zaW4gKiBwaGkuc2luLAoJCQkJCQl0aGV0YS5jb3MKCQkJCQldICogcgoJCQkJKQoJCQl9CgkJfTsKCQlhbnN3ZXIKCX0=",
  function (_n, _r) {
    let _a = _solidus_2(_asterisk_2(_pi_1(4n), _square_1(_r)), _n);
    let _d = _sqrt_1(_a);
    let _mTheta = _round_1(_solidus_2(_pi_1(1n), _d));
    let _dTheta = _solidus_2(_pi_1(1n), _mTheta);
    let _dPhi = _solidus_2(_a, _dTheta);
    let _answer = [];
    _toDo_3(0n, _hyphenMinus_2(_mTheta, 1n), function (_m) {
      let _theta = _solidus_2(_pi_1(_plusSign_2(_m, 0.5)), _mTheta);
      let _mPhi = _round_1(
        _solidus_2(_asterisk_2(_pi_1(2n), _sin_1(_theta)), _dPhi),
      );
      return _toDo_3(0n, _hyphenMinus_2(_mPhi, 1n), function (_n) {
        let _phi = _solidus_2(_asterisk_2(_pi_1(2n), _n), _mPhi);
        return _addInPlace_2(
          _answer,
          _asterisk_2([
            _asterisk_2(_sin_1(_theta), _cos_1(_phi)),
            _asterisk_2(_sin_1(_theta), _sin_1(_phi)),
            _cos_1(_theta),
          ], _r),
        );
      });
    });
    return _answer;
  },
], [
  ["spherePointsFibonacci"],
  ["n"],
  "eyA6biB8CgkJbGV0IGFuc3dlciA9IFtdOwoJCWxldCBwaGkgPSAoNS5zcXJ0IC0gMSkucGk7CgkJMC50b0RvKG4gLSAxKSB7IDppIHwKCQkJbGV0IHkgPSAxIC0gKChpIC8gKG4gLSAxKSkgKiAyKTsKCQkJbGV0IHJhZGl1cyA9ICgxIC0gKHkgKiB5KSkuc3FydDsKCQkJbGV0IHRoZXRhID0gcGhpICogaTsKCQkJbGV0IHggPSB0aGV0YS5jb3MgKiByYWRpdXM7CgkJCWxldCB6ID0gdGhldGEuc2luICogcmFkaXVzOwoJCQlhbnN3ZXIuYWRkIShbeCwgeSwgel0pCgkJfTsKCQlhbnN3ZXIKCX0=",
  function (_n) {
    let _answer = [];
    let _phi = _pi_1(_hyphenMinus_2(_sqrt_1(5n), 1n));
    _toDo_3(0n, _hyphenMinus_2(_n, 1n), function (_i) {
      let _y = _hyphenMinus_2(
        1n,
        _asterisk_2(_solidus_2(_i, _hyphenMinus_2(_n, 1n)), 2n),
      );
      let _radius = _sqrt_1(_hyphenMinus_2(1n, _asterisk_2(_y, _y)));
      let _theta = _asterisk_2(_phi, _i);
      let _x = _asterisk_2(_cos_1(_theta), _radius);
      let _z = _asterisk_2(_sin_1(_theta), _radius);
      return _addInPlace_2(_answer, [_x, _y, _z]);
    });
    return _answer;
  },
], [
  ["squareSpiralPoints"],
  ["n"],
  "eyA6biB8CgkJbGV0IG0gPSBuIC8vIDIgKyAxOwoJCWxldCBsID0gMS50b0NvbGxlY3QobSkgeyA6aSB8CgkJCVtpLCBpXQoJCX0uY2F0ZW5hdGUuZmlyc3Qobik7CgkJbGV0IGEgPSBsLmNvbGxlY3QgeyA6aSB8CgkJCVs5MC5kZWdyZWVdICsrIExpc3QoaSAtIDEsIDApCgkJfS5jYXRlbmF0ZTsKCQlsZXQgZCA9IExpc3QoYS5zaXplLCAxKTsKCQlhbmdsZVBhdGgoYSwgZCwgWzAgMF0sIDApCgl9",
  function (_n) {
    let _m = _plusSign_2(_solidusSolidus_2(_n, 2n), 1n);
    let _l = _first_2(
      _catenate_1(_toCollect_3(1n, _m, function (_i) {
        return [_i, _i];
      })),
      _n,
    );
    let _a = _catenate_1(_collect_2(_l, function (_i) {
      return _plusSignPlusSign_2(
        [_degree_1(90n)],
        _List_2(_hyphenMinus_2(_i, 1n), 0n),
      );
    }));
    let _d = _List_2(_size_1(_a), 1n);
    return _anglePath_4(_a, _d, [0n, 0n], 0n);
  },
], [
  ["triangularSpiralPoints"],
  ["n"],
  "eyA6biB8CgkJbGV0IGEgPSAxLnRvQ29sbGVjdChuKSB7IDppIHwKCQkJWzEyMC5kZWdyZWVdICsrIExpc3QoaSAtIDEsIDApCgkJfS5jYXRlbmF0ZTsKCQlsZXQgZCA9IExpc3QoYS5zaXplLCAxKTsKCQlhbmdsZVBhdGgoYSwgZCwgWzAgMF0sIDApCgl9",
  function (_n) {
    let _a = _catenate_1(_toCollect_3(1n, _n, function (_i) {
      return _plusSignPlusSign_2(
        [_degree_1(120n)],
        _List_2(_hyphenMinus_2(_i, 1n), 0n),
      );
    }));
    let _d = _List_2(_size_1(_a), 1n);
    return _anglePath_4(_a, _d, [0n, 0n], 0n);
  },
]]);
_declareMethodList_3(["@Number"], "Point", [[
  ["isOrigin"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc1plcm8KCX0=",
  function (_self) {
    return _isZero_1(_self);
  },
]]);
_declareMethodList_3(["@At"], "Point", [[
  ["staircasePath"],
  ["self", "aList", "origin"],
  "eyA6c2VsZiA6YUxpc3QgOm9yaWdpbiB8CgkJbGV0IGMgPSBbb3JpZ2luXTsKCQlhTGlzdC5kbyB7IDppIHwKCQkJbGV0IGEgPSBjLmxhc3Q7CgkJCWxldCBiID0gc2VsZltpXTsKCQkJYy5hZGQhKGEgKyBiKQoJCX07CgkJYwoJfQ==",
  function (_self, _aList, _origin) {
    let _c = [_origin];
    _do_2(_aList, function (_i) {
      let _a = _last_1(_c);
      let _b = _at_2(_self, _i);
      return _addInPlace_2(_c, _plusSign_2(_a, _b));
    });
    return _c;
  },
]]);
