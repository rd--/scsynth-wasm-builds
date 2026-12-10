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
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _exclamationMark_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _coordinates_1(_self);
      }, []),
      2n,
    );
  }, ["self"]),
], [
  ["circleInversion"],
  ["self", "circle"],
  "eyA6c2VsZiA6Y2lyY2xlIHwKCQlzZWxmLmNvb3JkaW5hdGVzLmlzVmVyeUNsb3NlKGNpcmNsZS5jZW50ZXIpLmlmIHsKCQkJSW5maW5pdHkKCQl9IHsKCQkJc2VsZi5jb29yZGluYXRlcy5jaXJjbGVJbnZlcnNpb24oY2lyY2xlKS5Qb2ludAoJCX0KCX0=",
  sl.annotateFunction(function (_self, _circle) {
    /* Statements */
    return _if_3(
      _isVeryClose_2(_coordinates_1(_self), _center_1(_circle)),
      sl.annotateFunction(function () {
        /* Statements */
        return Infinity;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _Point_1(_circleInversion_2(_coordinates_1(_self), _circle));
      }, []),
    );
  }, ["self", "circle"]),
], [
  ["edgeCount"],
  ["self"],
  "eyA6c2VsZiB8CgkJMAoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return 0n;
  }, ["self"]),
], [
  ["edgeList"],
  ["self"],
  "eyA6c2VsZiB8CgkJW10KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return [];
  }, ["self"]),
], [
  ["isOrigin"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb29yZGluYXRlcy5pc09yaWdpbgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _isOrigin_1(_coordinates_1(_self));
  }, ["self"]),
], [
  ["midpoint"],
  ["self", "aPoint"],
  "eyA6c2VsZiA6YVBvaW50IHwKCQlQb2ludChbc2VsZi5jb29yZGluYXRlcywgYVBvaW50LmNvb3JkaW5hdGVzXS5taWRwb2ludCkKCX0=",
  sl.annotateFunction(function (_self, _aPoint) {
    /* Statements */
    return _Point_1(
      _midpoint_1([_coordinates_1(_self), _coordinates_1(_aPoint)]),
    );
  }, ["self", "aPoint"]),
], [
  ["project"],
  ["self", "projection"],
  "eyA6c2VsZiA6cHJvamVjdGlvbiB8CgkJbGV0IGYvMSA9IHByb2plY3Rpb24udW5hcnlGdW5jdGlvbjsKCQlQb2ludCgKCQkJZihzZWxmLmNvb3JkaW5hdGVzKQoJCSkKCX0=",
  sl.annotateFunction(function (_self, _projection) {
    /* Statements */
    let _f_1 = _unaryFunction_1(_projection);
    sl.splArityCheck(_f_1, 1, "Initializer: _f_1");
    return _Point_1(_f_1(_coordinates_1(_self)));
  }, ["self", "projection"]),
], [
  ["svgFragment"],
  ["self", "options"],
  "eyA6c2VsZiA6b3B0aW9ucyB8CgkJbGV0IHByZWNpc2lvbiA9IG9wdGlvbnNbJ3ByZWNpc2lvbiddOwoJCWxldCBzY2FsZUZhY3RvciA9IG9wdGlvbnNbJ3NjYWxlRmFjdG9yJ107CgkJc2VsZi5pc1BsYW5hci5pZiB7CgkJCSc8Y2lyY2xlIGN4PSIlIiBjeT0iJSIgcj0iJSIgLz4nLmZvcm1hdChbCgkJCQlzZWxmLmNvb3JkaW5hdGVzWzFdLmRlY2ltYWxTdHJpbmdUb1NjYWxlKHByZWNpc2lvbiksCgkJCQlzZWxmLmNvb3JkaW5hdGVzWzJdLmRlY2ltYWxTdHJpbmdUb1NjYWxlKHByZWNpc2lvbiksCgkJCQkoMC41IC8gc2NhbGVGYWN0b3IpLmRlY2ltYWxTdHJpbmdUb1NjYWxlKHByZWNpc2lvbikKCQkJXSkKCQl9IHsKCQkJc2VsZi5lcnJvcignc3ZnRnJhZ21lbnQ6IG5vdCBwbGFuYXInKQoJCX0KCX0=",
  sl.annotateFunction(function (_self, _options) {
    /* Statements */
    let _precision = _at_2(_options, "precision");
    let _scaleFactor = _at_2(_options, "scaleFactor");
    return _if_3(
      _isPlanar_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _format_2('<circle cx="%" cy="%" r="%" />', [
          _decimalStringToScale_2(_at_2(_coordinates_1(_self), 1n), _precision),
          _decimalStringToScale_2(_at_2(_coordinates_1(_self), 2n), _precision),
          _decimalStringToScale_2(_solidus_2(0.5, _scaleFactor), _precision),
        ]);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "svgFragment: not planar");
      }, []),
    );
  }, ["self", "options"]),
], [
  ["vertexCoordinates"],
  ["self"],
  "eyA6c2VsZiB8CgkJW3NlbGYuY29vcmRpbmF0ZXNdCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return [_coordinates_1(_self)];
  }, ["self"]),
]]);
_declareMethodList_3(["List"], "Point", [[
  ["Point"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5hdFZlY3Rvck9yRWxlbWVudHdpc2UgeyA6ZWFjaCB8CgkJCXVuY2hlY2tlZFBvaW50KGVhY2gpCgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _atVectorOrElementwise_2(
      _self,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _uncheckedPoint_1(_each);
      }, ["each"]),
    );
  }, ["self"]),
], [
  ["anglePath"],
  ["angles", "distances", "origin", "initialAngle"],
  "eyA6YW5nbGVzIDpkaXN0YW5jZXMgOm9yaWdpbiA6aW5pdGlhbEFuZ2xlIHwKCQlsZXQgYW5zd2VyID0gW29yaWdpbl07CgkJbGV0IHRoZXRhID0gaW5pdGlhbEFuZ2xlOwoJCWxldCBwID0gb3JpZ2luOwoJCWFuZ2xlcy53aXRoSW5kZXhEbyB7IDplYWNoIDppbmRleCB8CgkJCWxldCByID0gZGlzdGFuY2VzLmF0V3JhcChpbmRleCk7CgkJCXRoZXRhIDo9ICh0aGV0YSArIGVhY2gpICUgMi5waTsKCQkJcCA6PSBwICsgKHRoZXRhLmFuZ2xlVmVjdG9yICogcik7CgkJCWFuc3dlci5hZGQhKHApCgkJfTsKCQlhbnN3ZXIKCX0=",
  sl.annotateFunction(function (_angles, _distances, _origin, _initialAngle) {
    /* Statements */
    let _answer = [_origin];
    let _theta = _initialAngle;
    let _p = _origin;
    _withIndexDo_2(
      _angles,
      sl.annotateFunction(function (_each, _index) {
        /* Statements */
        let _r = _atWrap_2(_distances, _index);
        _theta = _percentSign_2(_plusSign_2(_theta, _each), _pi_1(2n));
        _p = _plusSign_2(_p, _asterisk_2(_angleVector_1(_theta), _r));
        return _addInPlace_2(_answer, _p);
      }, ["each", "index"]),
    );
    return _answer;
  }, ["angles", "distances", "origin", "initialAngle"]),
], [
  ["anglePath"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5hbmdsZVBhdGgoWzFdLCBbMCAwXSwgMCkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _anglePath_4(_self, [1n], [0n, 0n], 0n);
  }, ["self"]),
], [
  ["coordinateBoundingBox"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IG1pbmltdW0gPSBzZWxmLmFueU9uZS5jb3B5OwoJCWxldCBtYXhpbXVtID0gbWluaW11bS5jb3B5OwoJCXNlbGYuZG8geyA6ZWFjaCB8CgkJCWVhY2gud2l0aEluZGV4RG8geyA6biA6aSB8CgkJCQkobiA8IG1pbmltdW1baV0pLmlmVHJ1ZSB7CgkJCQkJbWluaW11bVtpXSA6PSBuCgkJCQl9OwoJCQkJKG4gPiBtYXhpbXVtW2ldKS5pZlRydWUgewoJCQkJCW1heGltdW1baV0gOj0gbgoJCQkJfQoJCQl9CgkJfTsKCQlbbWluaW11bSwgbWF4aW11bV0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _minimum = _copy_1(_anyOne_1(_self));
    let _maximum = _copy_1(_minimum);
    _do_2(
      _self,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _withIndexDo_2(
          _each,
          sl.annotateFunction(function (_n, _i) {
            /* Statements */
            _ifTrue_2(
              _lessThanSign_2(_n, _at_2(_minimum, _i)),
              sl.annotateFunction(function () {
                /* Statements */
                return _putInPlace_3(_minimum, _i, _n);
              }, []),
            );
            return _ifTrue_2(
              _greaterThanSign_2(_n, _at_2(_maximum, _i)),
              sl.annotateFunction(function () {
                /* Statements */
                return _putInPlace_3(_maximum, _i, _n);
              }, []),
            );
          }, ["n", "i"]),
        );
      }, ["each"]),
    );
    return [_minimum, _maximum];
  }, ["self"]),
], [
  ["coordinateBounds"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb29yZGluYXRlQm91bmRpbmdCb3gudHJhbnNwb3NlCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _transpose_1(_coordinateBoundingBox_1(_self));
  }, ["self"]),
], [
  ["coordinates"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _self;
  }, ["self"]),
], [
  ["counterClockwiseVectorAngle"],
  ["u", "v"],
  "eyA6dSA6diB8CgkJbGV0IHRoZXRhID0gc2lnbmVkVmVjdG9yQW5nbGUodSwgdik7CgkJKHRoZXRhIDwgMCkuaWYgewoJCQl0aGV0YSArIDIucGkKCQl9IHsKCQkJdGhldGEKCQl9Cgl9",
  sl.annotateFunction(function (_u, _v) {
    /* Statements */
    let _theta = _signedVectorAngle_2(_u, _v);
    return _if_3(
      _lessThanSign_2(_theta, 0n),
      sl.annotateFunction(function () {
        /* Statements */
        return _plusSign_2(_theta, _pi_1(2n));
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _theta;
      }, []),
    );
  }, ["u", "v"]),
], [
  ["findShortestTour"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZgoJCS5kaXN0YW5jZU1hdHJpeAoJCS5oZWxkS2FycEFsZ29yaXRobQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _heldKarpAlgorithm_1(_distanceMatrix_1(_self));
  }, ["self"]),
], [
  ["isOrigin"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5hbGxTYXRpc2Z5KGlzWmVyby8xKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _allSatisfy_2(_self, _isZero_1);
  }, ["self"]),
], [
  ["lineEquation"],
  ["p1", "p2"],
  "eyA6cDEgOnAyIHwKCQlsZXQgW3gxLCB5MV0gPSBwMTsKCQlsZXQgW3gyLCB5Ml0gPSBwMjsKCQlsZXQgYSA9IHkyIC0geTE7CgkJbGV0IGIgPSB4MSAtIHgyOwoJCWxldCBjID0gKHkxICogKHgyIC0geDEpKSAtICh4MSAqICh5MiAtIHkxKSk7CgkJbGV0IGUgPSBbYSwgYiwgY107CgkJZS5hbGxTYXRpc2Z5KGlzSW50ZWdlclZhbHVlZE51bWJlci8xKS5pZiB7CgkJCWUgLyBlLmdjZAoJCX0gewoJCQllCgkJfQoJfQ==",
  sl.annotateFunction(function (_p1, _p2) {
    /* Statements */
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
    return _if_3(
      _allSatisfy_2(_e, _isIntegerValuedNumber_1),
      sl.annotateFunction(function () {
        /* Statements */
        return _solidus_2(_e, _gcd_1(_e));
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _e;
      }, []),
    );
  }, ["p1", "p2"]),
], [
  ["lineEquationPolynomial"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IFthLCBiLCBjXSA9IHNlbGY7CgkJbGV0IG0gPSAwIC0gKGMgLyBiKTsKCQlsZXQgeSA9IDAgLSAoYSAvIGIpOwoJCVVuaXZhcmlhdGVQb2x5bm9taWFsKFttLCB5XSkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let __SplVar3 = _assertIsOfSize_2(_self, 3n);
    let _a = _at_2(__SplVar3, 1n);
    let _b = _at_2(__SplVar3, 2n);
    let _c = _at_2(__SplVar3, 3n);
    let _m = _hyphenMinus_2(0n, _solidus_2(_c, _b));
    let _y = _hyphenMinus_2(0n, _solidus_2(_a, _b));
    return _UnivariatePolynomial_1([_m, _y]);
  }, ["self"]),
], [
  ["lineLineIntersection"],
  ["l1", "l2"],
  "eyA6bDEgOmwyIHwKCQlsZXQgW3AxLCBwMl0gPSBsMTsKCQlsZXQgW3AzLCBwNF0gPSBsMjsKCQlsZXQgW3gxLCB5MV0gPSBwMTsKCQlsZXQgW3gyLCB5Ml0gPSBwMjsKCQlsZXQgW3gzLCB5M10gPSBwMzsKCQlsZXQgW3g0LCB5NF0gPSBwNDsKCQlsZXQgYTEgPSB5MiAtIHkxOwoJCWxldCBiMSA9IHgxIC0geDI7CgkJbGV0IGMxID0gKGExICogeDEpICsgKGIxICogeTEpOwoJCWxldCBhMiA9IHk0IC0geTM7CgkJbGV0IGIyID0geDMgLSB4NDsKCQlsZXQgYzIgPSAoYTIgKiB4MykgKyAoYjIgKiB5Myk7CgkJbGV0IGRlbHRhID0gKGExICogYjIpIC0gKGEyICogYjEpOwoJCVsKCQkJKChiMiAqIGMxKSAtIChiMSAqIGMyKSkgLyBkZWx0YSwKCQkJKChhMSAqIGMyKSAtIChhMiAqIGMxKSkgLyBkZWx0YQoJCV0KCX0=",
  sl.annotateFunction(function (_l1, _l2) {
    /* Statements */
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
  }, ["l1", "l2"]),
], [
  ["linePlaneIntersection"],
  ["p0", "n", "l0", "l"],
  "eyA6cDAgOm4gOmwwIDpsIHwKCQlsZXQgbG4gPSBsLmRvdChuKTsKCQlsbi5pc1ZlcnlDbG9zZSgwKS5pZiB7CgkJCW5pbAoJCX0gewoJCQlsZXQgZCA9IChwMCAtIGwwKS5kb3QobikgLyBsbjsKCQkJbDAgKyAobCAqIGQpCgkJfQoJfQ==",
  sl.annotateFunction(function (_p0, _n, _l0, _l) {
    /* Statements */
    let _ln = _dot_2(_l, _n);
    return _if_3(
      _isVeryClose_2(_ln, 0n),
      sl.annotateFunction(function () {
        /* Statements */
        return null;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _d = _solidus_2(_dot_2(_hyphenMinus_2(_p0, _l0), _n), _ln);
        return _plusSign_2(_l0, _asterisk_2(_l, _d));
      }, []),
    );
  }, ["p0", "n", "l0", "l"]),
], [
  ["midpoint"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IFt1LCB2XSA9IHNlbGY7CgkJdSArICgodiAtIHUpIC8gMikKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let __SplVar10 = _assertIsOfSize_2(_self, 2n);
    let _u = _at_2(__SplVar10, 1n);
    let _v = _at_2(__SplVar10, 2n);
    return _plusSign_2(_u, _solidus_2(_hyphenMinus_2(_v, _u), 2n));
  }, ["self"]),
], [
  ["perpendicularBisector"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IFt1LCB2XSA9IHNlbGY7CgkJbGV0IG0gPSAwLjUucGkucm90YXRpb25NYXRyaXg7CgkJSW5maW5pdGVMaW5lKAoJCQlbdSB2XS5taWRwb2ludCwKCQkJKHYgLSB1KS5kb3QobSkKCQkpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let __SplVar11 = _assertIsOfSize_2(_self, 2n);
    let _u = _at_2(__SplVar11, 1n);
    let _v = _at_2(__SplVar11, 2n);
    let _m = _rotationMatrix_1(_pi_1(0.5));
    return _InfiniteLine_2(
      _midpoint_1([_u, _v]),
      _dot_2(_hyphenMinus_2(_v, _u), _m),
    );
  }, ["self"]),
], [
  ["planarAngle"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IFtxMSwgcCwgcTJdID0gc2VsZjsKCQlsZXQgW3gxLCB5MV0gPSBxMTsKCQlsZXQgW3gwLCB5MF0gPSBwOwoJCWxldCBbeDIsIHkyXSA9IHEyOwoJCWxldCBhID0gKHgxIC0geDApICogKHgyIC0geDApOwoJCWxldCBiID0gKHkxIC0geTApICogKHkyIC0geTApOwoJCWxldCBjID0gKHgxIC0geDApLnNxdWFyZSArICh5MSAtIHkwKS5zcXVhcmU7CgkJbGV0IGQgPSAoeDIgLSB4MCkuc3F1YXJlICsgKHkyIC0geTApLnNxdWFyZTsKCQlsZXQgZSA9IChhICsgYikgLyAoYy5zcXJ0ICogZC5zcXJ0KTsKCQllLmFyY0NvcwoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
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
  }, ["self"]),
], [
  ["pointLineDistance"],
  ["aLine", "aPoint"],
  "eyA6YUxpbmUgOmFQb2ludCB8CgkJbGV0IFtwMSwgcDJdID0gYUxpbmU7CgkJbGV0IHAwID0gYVBvaW50OwoJCShwMC5zaXplID0gMikuaWYgewoJCQkoMiAqIFtwMCwgcDEsIHAyXS5zaG9lbGFjZUZvcm11bGEpLmFicyAvIHAxLmV1Y2xpZGVhbkRpc3RhbmNlKHAyKS5hYnMKCQl9IHsKCQkJKHAwIC0gcDEpLmNyb3NzKHAwIC0gcDIpLm5vcm0gLyAocDIgLSBwMSkubm9ybQoJCX0KCX0=",
  sl.annotateFunction(function (_aLine, _aPoint) {
    /* Statements */
    let __SplVar16 = _assertIsOfSize_2(_aLine, 2n);
    let _p1 = _at_2(__SplVar16, 1n);
    let _p2 = _at_2(__SplVar16, 2n);
    let _p0 = _aPoint;
    return _if_3(
      _equalsSign_2(_size_1(_p0), 2n),
      sl.annotateFunction(function () {
        /* Statements */
        return _solidus_2(
          _abs_1(_asterisk_2(2n, _shoelaceFormula_1([_p0, _p1, _p2]))),
          _abs_1(_euclideanDistance_2(_p1, _p2)),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _solidus_2(
          _norm_1(_cross_2(_hyphenMinus_2(_p0, _p1), _hyphenMinus_2(_p0, _p2))),
          _norm_1(_hyphenMinus_2(_p2, _p1)),
        );
      }, []),
    );
  }, ["aLine", "aPoint"]),
], [
  ["pointLineNearest"],
  ["l", "p"],
  "eyA6bCA6cCB8CgkJbGV0IFthLCBiXSA9IGw7CgkJbGV0IHUgPSBwIC0gYTsKCQlsZXQgdiA9IGIgLSBhOwoJCWxldCByID0gcHJvamVjdGlvbih1LCB2KTsKCQlhICsgcgoJfQ==",
  sl.annotateFunction(function (_l, _p) {
    /* Statements */
    let __SplVar17 = _assertIsOfSize_2(_l, 2n);
    let _a = _at_2(__SplVar17, 1n);
    let _b = _at_2(__SplVar17, 2n);
    let _u = _hyphenMinus_2(_p, _a);
    let _v = _hyphenMinus_2(_b, _a);
    let _r = _projection_2(_u, _v);
    return _plusSign_2(_a, _r);
  }, ["l", "p"]),
], [
  ["pointLineSegmentNearest"],
  ["l", "p"],
  "eyA6bCA6cCB8CgkJbGV0IFthLCBiXSA9IGw7CgkJbGV0IGQgPSBhLmV1Y2xpZGVhbkRpc3RhbmNlKGIpOwoJCShkID0gMCkuaWYgewoJCQlhCgkJfSB7CgkJCWxldCB1ID0gcCAtIGE7CgkJCWxldCB2ID0gYiAtIGE7CgkJCWxldCByID0gcHJvamVjdGlvbih1LCB2KTsKCQkJbGV0IHQgPSB2LnVuc2lnbmVkVmVjdG9yQW5nbGUocik7CgkJCSh0IH4gMS5waSkuaWYgewoJCQkJYQoJCQl9IHsKCQkJCWxldCBpID0gYSArIHI7CgkJCQkoYS5ldWNsaWRlYW5EaXN0YW5jZShpKSA+IGQpLmlmIHsKCQkJCQliCgkJCQl9IHsKCQkJCQlpCgkJCQl9CgkJCX0KCQl9Cgl9",
  sl.annotateFunction(function (_l, _p) {
    /* Statements */
    let __SplVar18 = _assertIsOfSize_2(_l, 2n);
    let _a = _at_2(__SplVar18, 1n);
    let _b = _at_2(__SplVar18, 2n);
    let _d = _euclideanDistance_2(_a, _b);
    return _if_3(
      _equalsSign_2(_d, 0n),
      sl.annotateFunction(function () {
        /* Statements */
        return _a;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _u = _hyphenMinus_2(_p, _a);
        let _v = _hyphenMinus_2(_b, _a);
        let _r = _projection_2(_u, _v);
        let _t = _unsignedVectorAngle_2(_v, _r);
        return _if_3(
          _tilde_2(_t, _pi_1(1n)),
          sl.annotateFunction(function () {
            /* Statements */
            return _a;
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            let _i = _plusSign_2(_a, _r);
            return _if_3(
              _greaterThanSign_2(_euclideanDistance_2(_a, _i), _d),
              sl.annotateFunction(function () {
                /* Statements */
                return _b;
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                return _i;
              }, []),
            );
          }, []),
        );
      }, []),
    );
  }, ["l", "p"]),
], [
  ["polylineArcLength"],
  ["p"],
  "eyA6cCB8CgkJcC5hZGphY2VudFBhaXJzQ29sbGVjdChldWNsaWRlYW5EaXN0YW5jZS8yKS5zdW0KCX0=",
  sl.annotateFunction(function (_p) {
    /* Statements */
    return _sum_1(_adjacentPairsCollect_2(_p, _euclideanDistance_2));
  }, ["p"]),
], [
  ["shoelaceFormula"],
  ["p"],
  "eyA6cCB8CgkJbGV0IG4gPSBwLnNpemU7CgkJbGV0IGEgPSAwOwoJCTEudG9EbyhuKSB7IDppIHwKCQkJbGV0IGogPSAoaSA9IG4pLmlmIHsgMSB9IHsgaSArIDF9OwoJCQlsZXQgZCA9IChwW2ldWzFdICogcFtqXVsyXSkgLSAocFtqXVsxXSAqIHBbaV1bMl0pOwoJCQlhIDo9IGEgKyBkCgkJfTsKCQlhIC8gMgoJfQ==",
  sl.annotateFunction(function (_p) {
    /* Statements */
    let _n = _size_1(_p);
    let _a = 0n;
    _toDo_3(
      1n,
      _n,
      sl.annotateFunction(function (_i) {
        /* Statements */
        let _j = _if_3(
          _equalsSign_2(_i, _n),
          sl.annotateFunction(function () {
            /* Statements */
            return 1n;
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _plusSign_2(_i, 1n);
          }, []),
        );
        let _d = _hyphenMinus_2(
          _asterisk_2(_at_2(_at_2(_p, _i), 1n), _at_2(_at_2(_p, _j), 2n)),
          _asterisk_2(_at_2(_at_2(_p, _j), 1n), _at_2(_at_2(_p, _i), 2n)),
        );
        return _a = _plusSign_2(_a, _d);
      }, ["i"]),
    );
    return _solidus_2(_a, 2n);
  }, ["p"]),
], [
  ["signedVectorAngle"],
  ["u", "v"],
  "eyA6dSA6diB8CgkJbGV0IFt1MSwgdTJdID0gdTsKCQlsZXQgW3YxLCB2Ml0gPSB2OwoJCWxldCBhID0gKHUxICogdjIpIC0gKHUyICogdjEpOwoJCWxldCBiID0gKHUxICogdjEpICsgKHUyICogdjIpOwoJCWF0YW4yKGEsIGIpCgl9",
  sl.annotateFunction(function (_u, _v) {
    /* Statements */
    let __SplVar19 = _assertIsOfSize_2(_u, 2n);
    let _u1 = _at_2(__SplVar19, 1n);
    let _u2 = _at_2(__SplVar19, 2n);
    let __SplVar20 = _assertIsOfSize_2(_v, 2n);
    let _v1 = _at_2(__SplVar20, 1n);
    let _v2 = _at_2(__SplVar20, 2n);
    let _a = _hyphenMinus_2(_asterisk_2(_u1, _v2), _asterisk_2(_u2, _v1));
    let _b = _plusSign_2(_asterisk_2(_u1, _v1), _asterisk_2(_u2, _v2));
    return _atan2_2(_a, _b);
  }, ["u", "v"]),
], [
  ["slopeInterceptForm"],
  ["p", "q"],
  "eyA6cCA6cSB8CgkJbGV0IFt4MSwgeTFdID0gcDsKCQlsZXQgW3gyLCB5Ml0gPSBxOwoJCWxldCBtID0gKHkyIC0geTEpIC8gKHgyIC0geDEpOwoJCWxldCBjID0geTEgLSAobSAqIHgxKTsKCQlbbSwgY10KCX0=",
  sl.annotateFunction(function (_p, _q) {
    /* Statements */
    let __SplVar21 = _assertIsOfSize_2(_p, 2n);
    let _x1 = _at_2(__SplVar21, 1n);
    let _y1 = _at_2(__SplVar21, 2n);
    let __SplVar22 = _assertIsOfSize_2(_q, 2n);
    let _x2 = _at_2(__SplVar22, 1n);
    let _y2 = _at_2(__SplVar22, 2n);
    let _m = _solidus_2(_hyphenMinus_2(_y2, _y1), _hyphenMinus_2(_x2, _x1));
    let _c = _hyphenMinus_2(_y1, _asterisk_2(_m, _x1));
    return [_m, _c];
  }, ["p", "q"]),
], [
  ["unsignedVectorAngle"],
  ["u", "v"],
  "eyA6dSA6diB8CgkJKHUuaXNWZWN0b3IgJiB7IHYuaXNWZWN0b3IgfSkuaWYgewoJCQkodS5kb3QodikgLyAodS5ub3JtICogdi5ub3JtKSkuYXJjQ29zCgkJfSB7CgkJCXNlbGYuZXJyb3IoJ0xpc3Q+PnVuc2lnbmVkVmVjdG9yQW5nbGU6IG5vdCB2ZWN0b3JzJykKCQl9Cgl9",
  sl.annotateFunction(function (_u, _v) {
    /* Statements */
    return _if_3(
      _ampersand_2(
        _isVector_1(_u),
        sl.annotateFunction(function () {
          /* Statements */
          return _isVector_1(_v);
        }, []),
      ),
      sl.annotateFunction(function () {
        /* Statements */
        return _arcCos_1(
          _solidus_2(_dot_2(_u, _v), _asterisk_2(_norm_1(_u), _norm_1(_v))),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "List>>unsignedVectorAngle: not vectors");
      }, []),
    );
  }, ["u", "v"]),
], [
  ["vectorAngle"],
  ["u", "v", "rule"],
  "eyA6dSA6diA6cnVsZSB8CgkJcnVsZS5jYXNlT2YoCgkJCVsKCQkJCSdDb3VudGVyQ2xvY2t3aXNlJyAtPiB7IGNvdW50ZXJDbG9ja3dpc2VWZWN0b3JBbmdsZSh1LCB2KSB9LAoJCQkJJ1NpZ25lZCcgLT4geyBzaWduZWRWZWN0b3JBbmdsZSh1LCB2KSB9LAoJCQkJJ1Vuc2lnbmVkJyAtPiB7IHVuc2lnbmVkVmVjdG9yQW5nbGUodSwgdikgfQoJCQldCgkJKQoJfQ==",
  sl.annotateFunction(function (_u, _v, _rule) {
    /* Statements */
    return _caseOf_2(_rule, [
      _hyphenMinusGreaterThanSign_2(
        "CounterClockwise",
        sl.annotateFunction(function () {
          /* Statements */
          return _counterClockwiseVectorAngle_2(_u, _v);
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        "Signed",
        sl.annotateFunction(function () {
          /* Statements */
          return _signedVectorAngle_2(_u, _v);
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        "Unsigned",
        sl.annotateFunction(function () {
          /* Statements */
          return _unsignedVectorAngle_2(_u, _v);
        }, []),
      ),
    ]);
  }, ["u", "v", "rule"]),
]]);
_declareMethodList_3(["Association"], "Point", [[
  ["planarAngle"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHAgPSBzZWxmLmtleTsKCQlsZXQgW3ExLCBxMl0gPSBzZWxmLnZhbHVlOwoJCWNvdW50ZXJDbG9ja3dpc2VWZWN0b3JBbmdsZShxMSAtIHAsIHEyIC0gcCkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _p = _key_1(_self);
    let __SplVar23 = _assertIsOfSize_2(_value_1(_self), 2n);
    let _q1 = _at_2(__SplVar23, 1n);
    let _q2 = _at_2(__SplVar23, 2n);
    return _counterClockwiseVectorAngle_2(
      _hyphenMinus_2(_q1, _p),
      _hyphenMinus_2(_q2, _p),
    );
  }, ["self"]),
]]);
_declareMethodList_3(["CartesianCoordinates"], "Point", [[
  ["Point"],
  ["self"],
  "eyA6c2VsZiB8CgkJUG9pbnQoc2VsZi5jb29yZGluYXRlcykKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _Point_1(_coordinates_1(_self));
  }, ["self"]),
]]);
_declareMethodList_3(["Record"], "Point", [[
  ["Point"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5DYXJ0ZXNpYW5Db29yZGluYXRlcy5Qb2ludAoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _Point_1(_CartesianCoordinates_1(_self));
  }, ["self"]),
]]);
_declareMethodList_3(["Tuple"], "Point", [[
  ["Point"],
  ["self"],
  "eyA6c2VsZiB8CgkJUG9pbnQoc2VsZi5MaXN0KQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _Point_1(_List_1(_self));
  }, ["self"]),
], [
  ["coordinates"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5MaXN0Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _List_1(_self);
  }, ["self"]),
]]);
_declareMethodList_3(["Integer", "@SmallInteger"], "Point", [[
  ["circlePoints"],
  ["n", "o", "r", "theta"],
  "eyA6biA6byA6ciA6dGhldGEgfAoJCWxldCBtID0gMi4wLnBpIC8gbjsKCQkwLjAudG8obiAtIDEuMCkuY29sbGVjdCB7IDppIHwKCQkJbyArIFtyLCB0aGV0YSArIChpICogbSldLmZyb21Qb2xhckNvb3JkaW5hdGVzCgkJfQoJfQ==",
  sl.annotateFunction(function (_n, _o, _r, _theta) {
    /* Statements */
    let _m = _solidus_2(_pi_1(2.0), _n);
    return _collect_2(
      _to_2(0.0, _hyphenMinus_2(_n, 1.0)),
      sl.annotateFunction(function (_i) {
        /* Statements */
        return _plusSign_2(
          _o,
          _fromPolarCoordinates_1([
            _r,
            _plusSign_2(_theta, _asterisk_2(_i, _m)),
          ]),
        );
      }, ["i"]),
    );
  }, ["n", "o", "r", "theta"]),
], [
  ["circlePoints"],
  ["n", "o", "r"],
  "eyA6biA6byA6ciB8CgkJbGV0IHRoZXRhID0gKDEuMCAvIG4pLnBpIC0gMC41LnBpOwoJCW4uY2lyY2xlUG9pbnRzKG8sIHIsIHRoZXRhKQoJfQ==",
  sl.annotateFunction(function (_n, _o, _r) {
    /* Statements */
    let _theta = _hyphenMinus_2(_pi_1(_solidus_2(1.0, _n)), _pi_1(0.5));
    return _circlePoints_4(_n, _o, _r, _theta);
  }, ["n", "o", "r"]),
], [
  ["hexagonalSpiralPoints"],
  ["n"],
  "eyA6biB8CgkJbGV0IG0gPSBuIC8vIDZMICsgMUw7CgkJbGV0IGwgPSAwTC50b0NvbGxlY3QobSkgeyA6aSB8CgkJCWkgKyBbMUwgMUwgMUwgMUwgMkwgMUxdCgkJfS5jYXRlbmF0ZS5maXJzdChuKTsKCQlsZXQgYSA9IGwuY29sbGVjdCB7IDppIHwKCQkJWzYwLmRlZ3JlZV0gKysgTGlzdChpIC0gMUwsIDAuMCkKCQl9LmNhdGVuYXRlOwoJCWxldCBkID0gTGlzdChhLnNpemUsIDEuMCk7CgkJYW5nbGVQYXRoKGEsIGQsIFswLjAgMC4wXSwgMC4wKQoJfQ==",
  sl.annotateFunction(function (_n) {
    /* Statements */
    let _m = _plusSign_2(_solidusSolidus_2(_n, 6n), 1n);
    let _l = _first_2(
      _catenate_1(_toCollect_3(
        0n,
        _m,
        sl.annotateFunction(function (_i) {
          /* Statements */
          return _plusSign_2(_i, [1n, 1n, 1n, 1n, 2n, 1n]);
        }, ["i"]),
      )),
      _n,
    );
    let _a = _catenate_1(_collect_2(
      _l,
      sl.annotateFunction(function (_i) {
        /* Statements */
        return _plusSignPlusSign_2(
          [_degree_1(60n)],
          _List_2(_hyphenMinus_2(_i, 1n), 0.0),
        );
      }, ["i"]),
    ));
    let _d = _List_2(_size_1(_a), 1.0);
    return _anglePath_4(_a, _d, [0.0, 0.0], 0.0);
  }, ["n"]),
], [
  ["spherePoints"],
  ["n", "r"],
  "eyA6biA6ciB8CgkJbGV0IGEgPSAoNC5waSAqIHIuc3F1YXJlKSAvIG47CgkJbGV0IGQgPSBhLnNxcnQ7CgkJbGV0IG1UaGV0YSA9ICgxLnBpIC8gZCkucm91bmQ7CgkJbGV0IGRUaGV0YSA9IDEucGkgLyBtVGhldGE7CgkJbGV0IGRQaGkgPSBhIC8gZFRoZXRhOwoJCWxldCBhbnN3ZXIgPSBbXTsKCQkwLnRvRG8obVRoZXRhIC0gMSkgeyA6bSB8CgkJCWxldCB0aGV0YSA9IChtICsgMC41KS5waSAvIG1UaGV0YTsKCQkJbGV0IG1QaGkgPSAoMi5waSAqIHRoZXRhLnNpbiAvIGRQaGkpLnJvdW5kOwoJCQkwLnRvRG8obVBoaSAtIDEpIHsgOm4gfAoJCQkJbGV0IHBoaSA9ICgyLnBpICogbikgLyBtUGhpOwoJCQkJYW5zd2VyLmFkZCEoCgkJCQkJWwoJCQkJCQl0aGV0YS5zaW4gKiBwaGkuY29zLAoJCQkJCQl0aGV0YS5zaW4gKiBwaGkuc2luLAoJCQkJCQl0aGV0YS5jb3MKCQkJCQldICogcgoJCQkJKQoJCQl9CgkJfTsKCQlhbnN3ZXIKCX0=",
  sl.annotateFunction(function (_n, _r) {
    /* Statements */
    let _a = _solidus_2(_asterisk_2(_pi_1(4n), _square_1(_r)), _n);
    let _d = _sqrt_1(_a);
    let _mTheta = _round_1(_solidus_2(_pi_1(1n), _d));
    let _dTheta = _solidus_2(_pi_1(1n), _mTheta);
    let _dPhi = _solidus_2(_a, _dTheta);
    let _answer = [];
    _toDo_3(
      0n,
      _hyphenMinus_2(_mTheta, 1n),
      sl.annotateFunction(function (_m) {
        /* Statements */
        let _theta = _solidus_2(_pi_1(_plusSign_2(_m, 0.5)), _mTheta);
        let _mPhi = _round_1(
          _solidus_2(_asterisk_2(_pi_1(2n), _sin_1(_theta)), _dPhi),
        );
        return _toDo_3(
          0n,
          _hyphenMinus_2(_mPhi, 1n),
          sl.annotateFunction(function (_n) {
            /* Statements */
            let _phi = _solidus_2(_asterisk_2(_pi_1(2n), _n), _mPhi);
            return _addInPlace_2(
              _answer,
              _asterisk_2([
                _asterisk_2(_sin_1(_theta), _cos_1(_phi)),
                _asterisk_2(_sin_1(_theta), _sin_1(_phi)),
                _cos_1(_theta),
              ], _r),
            );
          }, ["n"]),
        );
      }, ["m"]),
    );
    return _answer;
  }, ["n", "r"]),
], [
  ["spherePointsFibonacci"],
  ["n"],
  "eyA6biB8CgkJbGV0IGFuc3dlciA9IFtdOwoJCWxldCBwaGkgPSAoNS5zcXJ0IC0gMSkucGk7CgkJMC50b0RvKG4gLSAxKSB7IDppIHwKCQkJbGV0IHkgPSAxIC0gKChpIC8gKG4gLSAxKSkgKiAyKTsKCQkJbGV0IHJhZGl1cyA9ICgxIC0gKHkgKiB5KSkuc3FydDsKCQkJbGV0IHRoZXRhID0gcGhpICogaTsKCQkJbGV0IHggPSB0aGV0YS5jb3MgKiByYWRpdXM7CgkJCWxldCB6ID0gdGhldGEuc2luICogcmFkaXVzOwoJCQlhbnN3ZXIuYWRkIShbeCwgeSwgel0pCgkJfTsKCQlhbnN3ZXIKCX0=",
  sl.annotateFunction(function (_n) {
    /* Statements */
    let _answer = [];
    let _phi = _pi_1(_hyphenMinus_2(_sqrt_1(5n), 1n));
    _toDo_3(
      0n,
      _hyphenMinus_2(_n, 1n),
      sl.annotateFunction(function (_i) {
        /* Statements */
        let _y = _hyphenMinus_2(
          1n,
          _asterisk_2(_solidus_2(_i, _hyphenMinus_2(_n, 1n)), 2n),
        );
        let _radius = _sqrt_1(_hyphenMinus_2(1n, _asterisk_2(_y, _y)));
        let _theta = _asterisk_2(_phi, _i);
        let _x = _asterisk_2(_cos_1(_theta), _radius);
        let _z = _asterisk_2(_sin_1(_theta), _radius);
        return _addInPlace_2(_answer, [_x, _y, _z]);
      }, ["i"]),
    );
    return _answer;
  }, ["n"]),
], [
  ["squareSpiralPoints"],
  ["n"],
  "eyA6biB8CgkJbGV0IG0gPSBuIC8vIDIgKyAxOwoJCWxldCBsID0gMS50b0NvbGxlY3QobSkgeyA6aSB8CgkJCVtpLCBpXQoJCX0uY2F0ZW5hdGUuZmlyc3Qobik7CgkJbGV0IGEgPSBsLmNvbGxlY3QgeyA6aSB8CgkJCVs5MC5kZWdyZWVdICsrIExpc3QoaSAtIDEsIDApCgkJfS5jYXRlbmF0ZTsKCQlsZXQgZCA9IExpc3QoYS5zaXplLCAxKTsKCQlhbmdsZVBhdGgoYSwgZCwgWzAgMF0sIDApCgl9",
  sl.annotateFunction(function (_n) {
    /* Statements */
    let _m = _plusSign_2(_solidusSolidus_2(_n, 2n), 1n);
    let _l = _first_2(
      _catenate_1(_toCollect_3(
        1n,
        _m,
        sl.annotateFunction(function (_i) {
          /* Statements */
          return [_i, _i];
        }, ["i"]),
      )),
      _n,
    );
    let _a = _catenate_1(_collect_2(
      _l,
      sl.annotateFunction(function (_i) {
        /* Statements */
        return _plusSignPlusSign_2(
          [_degree_1(90n)],
          _List_2(_hyphenMinus_2(_i, 1n), 0n),
        );
      }, ["i"]),
    ));
    let _d = _List_2(_size_1(_a), 1n);
    return _anglePath_4(_a, _d, [0n, 0n], 0n);
  }, ["n"]),
], [
  ["triangularSpiralPoints"],
  ["n"],
  "eyA6biB8CgkJbGV0IGEgPSAxLnRvQ29sbGVjdChuKSB7IDppIHwKCQkJWzEyMC5kZWdyZWVdICsrIExpc3QoaSAtIDEsIDApCgkJfS5jYXRlbmF0ZTsKCQlsZXQgZCA9IExpc3QoYS5zaXplLCAxKTsKCQlhbmdsZVBhdGgoYSwgZCwgWzAgMF0sIDApCgl9",
  sl.annotateFunction(function (_n) {
    /* Statements */
    let _a = _catenate_1(
      _toCollect_3(
        1n,
        _n,
        sl.annotateFunction(function (_i) {
          /* Statements */
          return _plusSignPlusSign_2(
            [_degree_1(120n)],
            _List_2(_hyphenMinus_2(_i, 1n), 0n),
          );
        }, ["i"]),
      ),
    );
    let _d = _List_2(_size_1(_a), 1n);
    return _anglePath_4(_a, _d, [0n, 0n], 0n);
  }, ["n"]),
]]);
_declareMethodList_3(["@Number"], "Point", [[
  ["isOrigin"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc1plcm8KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _isZero_1(_self);
  }, ["self"]),
]]);
_declareMethodList_3(["@At"], "Point", [[
  ["staircasePath"],
  ["self", "aList", "origin"],
  "eyA6c2VsZiA6YUxpc3QgOm9yaWdpbiB8CgkJbGV0IGMgPSBbb3JpZ2luXTsKCQlhTGlzdC5kbyB7IDppIHwKCQkJbGV0IGEgPSBjLmxhc3Q7CgkJCWxldCBiID0gc2VsZltpXTsKCQkJYy5hZGQhKGEgKyBiKQoJCX07CgkJYwoJfQ==",
  sl.annotateFunction(function (_self, _aList, _origin) {
    /* Statements */
    let _c = [_origin];
    _do_2(
      _aList,
      sl.annotateFunction(function (_i) {
        /* Statements */
        let _a = _last_1(_c);
        let _b = _at_2(_self, _i);
        return _addInPlace_2(_c, _plusSign_2(_a, _b));
      }, ["i"]),
    );
    return _c;
  }, ["self", "aList", "origin"]),
]]);
