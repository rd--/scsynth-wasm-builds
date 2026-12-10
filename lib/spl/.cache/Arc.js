_declareType_6(
  "Arc",
  false,
  "Arc",
  ["@Object", "@Store", "@Equal", "@Geometry"],
  ["center", "radii", "angles"],
  "List",
);
_declareMethodList_3(["Arc"], "Arc", [[
  ["apothem"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGEgPSBzZWxmLmNob3JkTGVuZ3RoOwoJCWxldCByID0gc2VsZi5yYWRpdXM7CgkJKCg0ICogci5zcXVhcmUpIC0gYS5zcXVhcmUpLnNxcnQgLyAyCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _a = _chordLength_1(_self);
    let _r = _radius_1(_self);
    return _solidus_2(
      _sqrt_1(_hyphenMinus_2(_asterisk_2(4n, _square_1(_r)), _square_1(_a))),
      2n,
    );
  }, ["self"]),
], [
  ["approximation"],
  ["self"],
  "eyA6c2VsZiB8CgkJKDAgLS0gMSkuZGlzY3JldGl6ZSgKCQkJNjQsCgkJCXNlbGYucGFyYW1ldHJpY0VxdWF0aW9uCgkJKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _discretize_3(
      _hyphenMinusHyphenMinus_2(0n, 1n),
      64n,
      _parametricEquation_1(_self),
    );
  }, ["self"]),
], [
  ["arcLength"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHIgPSBzZWxmLnJhZGl1czsKCQlsZXQgdGhldGEgPSBzZWxmLmNlbnRyYWxBbmdsZTsKCQlyICogdGhldGEKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _r = _radius_1(_self);
    let _theta = _centralAngle_1(_self);
    return _asterisk_2(_r, _theta);
  }, ["self"]),
], [
  ["boundingBox"],
  ["self"],
  "eyA6c2VsZiB8CgkJLypbCgkJCXNlbGYuY2VudGVyIC0gc2VsZi5yYWRpaSwKCQkJc2VsZi5jZW50ZXIgKyBzZWxmLnJhZGlpCgkJXSovCgkJc2VsZi5hcHByb3hpbWF0aW9uLmNvb3JkaW5hdGVCb3VuZGluZ0JveAoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _coordinateBoundingBox_1(_approximation_1(_self));
  }, ["self"]),
], [
  ["centralAngle"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IFthLCBiXSA9IHNlbGYuYW5nbGVzOwoJCShiIC0gYSkgJSAyLnBpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let __SplVar1 = _assertIsOfSize_2(_angles_1(_self), 2n);
    let _a = _at_2(__SplVar1, 1n);
    let _b = _at_2(__SplVar1, 2n);
    return _percentSign_2(_hyphenMinus_2(_b, _a), _pi_1(2n));
  }, ["self"]),
], [
  ["centroid"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IFthLCBiXSA9IHNlbGYuYW5nbGVzOwoJCWxldCByID0gc2VsZi5yYWRpdXM7CgkJbGV0IGFscGhhID0gKGIgLSBhKSAvIDI7CgkJbGV0IHJobyA9ICg0ICogciAqIGFscGhhLnNpbikgLyAoMyAqIGFscGhhICogMik7CgkJbGV0IHRoZXRhID0gYSArIGFscGhhOwoJCWxldCBkID0gW3JobywgdGhldGFdLmZyb21Qb2xhckNvb3JkaW5hdGVzOwoJCXNlbGYuY2VudGVyICsgZAoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let __SplVar2 = _assertIsOfSize_2(_angles_1(_self), 2n);
    let _a = _at_2(__SplVar2, 1n);
    let _b = _at_2(__SplVar2, 2n);
    let _r = _radius_1(_self);
    let _alpha = _solidus_2(_hyphenMinus_2(_b, _a), 2n);
    let _rho = _solidus_2(
      _asterisk_2(_asterisk_2(4n, _r), _sin_1(_alpha)),
      _asterisk_2(_asterisk_2(3n, _alpha), 2n),
    );
    let _theta = _plusSign_2(_a, _alpha);
    let _d = _fromPolarCoordinates_1([_rho, _theta]);
    return _plusSign_2(_center_1(_self), _d);
  }, ["self"]),
], [
  ["chordLength"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHIgPSBzZWxmLnJhZGl1czsKCQlsZXQgdGhldGEgPSBzZWxmLmNlbnRyYWxBbmdsZTsKCQkyICogciAqICh0aGV0YSAvIDIpLnNpbgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _r = _radius_1(_self);
    let _theta = _centralAngle_1(_self);
    return _asterisk_2(_asterisk_2(2n, _r), _sin_1(_solidus_2(_theta, 2n)));
  }, ["self"]),
], [
  ["circle"],
  ["self"],
  "eyA6c2VsZiB8CgkJQ2lyY2xlKHNlbGYuY2VudGVyLCBzZWxmLnJhZGl1cykKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _Circle_2(_center_1(_self), _radius_1(_self));
  }, ["self"]),
], [
  ["ellipse"],
  ["self"],
  "eyA6c2VsZiB8CgkJRWxsaXBzZShzZWxmLmNlbnRlciwgc2VsZi5yYWRpaSkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _Ellipse_2(_center_1(_self), _radii_1(_self));
  }, ["self"]),
], [
  ["embeddingDimension"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jZW50ZXIuc2l6ZQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _size_1(_center_1(_self));
  }, ["self"]),
], [
  ["isCircularArc"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IFtyeCwgcnldID0gc2VsZi5yYWRpaTsKCQlyeCA9IHJ5Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let __SplVar3 = _assertIsOfSize_2(_radii_1(_self), 2n);
    let _rx = _at_2(__SplVar3, 1n);
    let _ry = _at_2(__SplVar3, 2n);
    return _equalsSign_2(_rx, _ry);
  }, ["self"]),
], [
  ["isMajorArc"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jZW50cmFsQW5nbGUgPiAxLnBpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _greaterThanSign_2(_centralAngle_1(_self), _pi_1(1n));
  }, ["self"]),
], [
  ["parametricEquation"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IFthLCBiXSA9IHNlbGYuYW5nbGVzOwoJCWxldCBjID0gKGEgPCBiKS5pZiB7IGIgfSB7IGIgKyAyLnBpIH07CgkJbGV0IGYvMSA9IHJlc2NhbGVGdW5jdGlvbihbMCwgMV0sIFthLCBjXSk7CgkJbGV0IGcvMSA9IGVsbGlwc2VDdXJ2ZShzZWxmLmNlbnRlciwgc2VsZi5yYWRpaSwgMCk7CgkJeyA6dGhldGEgfAoJCQlnKGYodGhldGEpKQoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let __SplVar4 = _assertIsOfSize_2(_angles_1(_self), 2n);
    let _a = _at_2(__SplVar4, 1n);
    let _b = _at_2(__SplVar4, 2n);
    let _c = _if_3(
      _lessThanSign_2(_a, _b),
      sl.annotateFunction(function () {
        /* Statements */
        return _b;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _plusSign_2(_b, _pi_1(2n));
      }, []),
    );
    let _f_1 = _rescaleFunction_2([0n, 1n], [_a, _c]);
    sl.splArityCheck(_f_1, 1, "Initializer: _f_1");
    let _g_1 = _ellipseCurve_3(_center_1(_self), _radii_1(_self), 0n);
    sl.splArityCheck(_g_1, 1, "Initializer: _g_1");
    return sl.annotateFunction(function (_theta) {
      /* Statements */
      return _g_1(_f_1(_theta));
    }, ["theta"]);
  }, ["self"]),
], [
  ["perimeter"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5hcmNMZW5ndGggKyAoMiAqIHNlbGYucmFkaXVzKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _plusSign_2(_arcLength_1(_self), _asterisk_2(2n, _radius_1(_self)));
  }, ["self"]),
], [
  ["radius"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IFtyeCwgcnldID0gc2VsZi5yYWRpaTsKCQkocnggPSByeSkuaWYgewoJCQlyeAoJCX0gewoJCQlzZWxmLmVycm9yKCdBcmM+PnJhZGl1czogdW5lcXVhbCByYWRpaScpCgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let __SplVar5 = _assertIsOfSize_2(_radii_1(_self), 2n);
    let _rx = _at_2(__SplVar5, 1n);
    let _ry = _at_2(__SplVar5, 2n);
    return _if_3(
      _equalsSign_2(_rx, _ry),
      sl.annotateFunction(function () {
        /* Statements */
        return _rx;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "Arc>>radius: unequal radii");
      }, []),
    );
  }, ["self"]),
], [
  ["sagitta"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5yYWRpdXMgLSBzZWxmLmFwb3RoZW0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _hyphenMinus_2(_radius_1(_self), _apothem_1(_self));
  }, ["self"]),
], [
  ["sector"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc0NpcmN1bGFyQXJjLmlmIHsKCQkJQ2lyY3VsYXJTZWN0b3Ioc2VsZikKCQl9IHsKCQkJc2VsZi5lcnJvcignc2VjdG9yOiBub3QgY2lyY3VsYXIgYXJjJykKCQl9Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isCircularArc_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _CircularSector_1(_self);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "sector: not circular arc");
      }, []),
    );
  }, ["self"]),
], [
  ["sectorArea"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHIgPSBzZWxmLnJhZGl1czsKCQlsZXQgdGhldGEgPSBzZWxmLmNlbnRyYWxBbmdsZTsKCQlyLnNxdWFyZSAqIHRoZXRhIC8gMgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _r = _radius_1(_self);
    let _theta = _centralAngle_1(_self);
    return _solidus_2(_asterisk_2(_square_1(_r), _theta), 2n);
  }, ["self"]),
], [
  ["segment"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc0NpcmN1bGFyQXJjLmlmIHsKCQkJQ2lyY3VsYXJTZWdtZW50KHNlbGYpCgkJfSB7CgkJCXNlbGYuZXJyb3IoJ3NlZ21lbnQ6IG5vdCBjaXJjdWxhciBhcmMnKQoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isCircularArc_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _CircularSegment_1(_self);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "segment: not circular arc");
      }, []),
    );
  }, ["self"]),
], [
  ["segmentArea"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHRoZXRhID0gc2VsZi5jZW50cmFsQW5nbGU7CgkJKHRoZXRhIDw9IDEucGkpLmlmIHsKCQkJbGV0IHIgPSBzZWxmLnJhZGl1czsKCQkJci5zcXVhcmUgKiAodGhldGEgLSB0aGV0YS5zaW4pIC8gMgoJCX0gewoJCQlzZWxmLmVycm9yKCdzZWdtZW50QXJlYTogzrg+z4AnKQoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _theta = _centralAngle_1(_self);
    return _if_3(
      _lessThanSignEqualsSign_2(_theta, _pi_1(1n)),
      sl.annotateFunction(function () {
        /* Statements */
        let _r = _radius_1(_self);
        return _solidus_2(
          _asterisk_2(_square_1(_r), _hyphenMinus_2(_theta, _sin_1(_theta))),
          2n,
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "segmentArea: θ>π");
      }, []),
    );
  }, ["self"]),
], [
  ["svgFragment"],
  ["self", "options"],
  "eyA6c2VsZiA6b3B0aW9ucyB8CgkJbGV0IHByZWNpc2lvbiA9IG9wdGlvbnNbJ3ByZWNpc2lvbiddOwoJCWxldCByID0gc2VsZi5yYWRpaTsKCQlsZXQgW2MsIHAsIHFdID0gc2VsZi52ZXJ0ZXhDb29yZGluYXRlczsKCQknPHBhdGggZD0iTSAlLCUgJSIgLz4nLmZvcm1hdCgKCQkJWwoJCQkJcFsxXS5kZWNpbWFsU3RyaW5nVG9TY2FsZShwcmVjaXNpb24pLAoJCQkJcFsyXS5kZWNpbWFsU3RyaW5nVG9TY2FsZShwcmVjaXNpb24pLAoJCQkJc3ZnQXJjVG8oclsxXSwgclsyXSwgMCwgc2VsZi5pc01ham9yQXJjLCB0cnVlLCBxWzFdLCBxWzJdLCBwcmVjaXNpb24pCgkJCV0KCQkpCgl9",
  sl.annotateFunction(function (_self, _options) {
    /* Statements */
    let _precision = _at_2(_options, "precision");
    let _r = _radii_1(_self);
    let __SplVar6 = _assertIsOfSize_2(_vertexCoordinates_1(_self), 3n);
    let _c = _at_2(__SplVar6, 1n);
    let _p = _at_2(__SplVar6, 2n);
    let _q = _at_2(__SplVar6, 3n);
    return _format_2('<path d="M %,% %" />', [
      _decimalStringToScale_2(_at_2(_p, 1n), _precision),
      _decimalStringToScale_2(_at_2(_p, 2n), _precision),
      _svgArcTo_8(
        _at_2(_r, 1n),
        _at_2(_r, 2n),
        0n,
        _isMajorArc_1(_self),
        true,
        _at_2(_q, 1n),
        _at_2(_q, 2n),
        _precision,
      ),
    ]);
  }, ["self", "options"]),
], [
  ["vertexCoordinates"],
  ["self"],
  "eyA6c2VsZiAgfAoJCWxldCBbY3gsIGN5XSA9IHNlbGYuY2VudGVyOwoJCWxldCBbcngsIHJ5XSA9IHNlbGYucmFkaWk7CgkJbGV0IFtzdGFydEFuZ2xlLCBlbmRBbmdsZV0gPSBzZWxmLmFuZ2xlczsKCQlsZXQgW3gxLCB5MV0gPSBbY3gsIGN5XSArIFtyeCAqIHN0YXJ0QW5nbGUuY29zLCByeSAqIHN0YXJ0QW5nbGUuc2luXTsKCQlsZXQgW3gyLCB5Ml0gPSBbY3gsIGN5XSArIFtyeCAqIGVuZEFuZ2xlLmNvcywgcnkgKiBlbmRBbmdsZS5zaW5dOwoJCVtjeCBjeTsgeDEgeTE7IHgyIHkyXQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let __SplVar7 = _assertIsOfSize_2(_center_1(_self), 2n);
    let _cx = _at_2(__SplVar7, 1n);
    let _cy = _at_2(__SplVar7, 2n);
    let __SplVar8 = _assertIsOfSize_2(_radii_1(_self), 2n);
    let _rx = _at_2(__SplVar8, 1n);
    let _ry = _at_2(__SplVar8, 2n);
    let __SplVar9 = _assertIsOfSize_2(_angles_1(_self), 2n);
    let _startAngle = _at_2(__SplVar9, 1n);
    let _endAngle = _at_2(__SplVar9, 2n);
    let __SplVar10 = _assertIsOfSize_2(
      _plusSign_2([_cx, _cy], [
        _asterisk_2(_rx, _cos_1(_startAngle)),
        _asterisk_2(_ry, _sin_1(_startAngle)),
      ]),
      2n,
    );
    let _x1 = _at_2(__SplVar10, 1n);
    let _y1 = _at_2(__SplVar10, 2n);
    let __SplVar11 = _assertIsOfSize_2(
      _plusSign_2([_cx, _cy], [
        _asterisk_2(_rx, _cos_1(_endAngle)),
        _asterisk_2(_ry, _sin_1(_endAngle)),
      ]),
      2n,
    );
    let _x2 = _at_2(__SplVar11, 1n);
    let _y2 = _at_2(__SplVar11, 2n);
    return [[_cx, _cy], [_x1, _y1], [_x2, _y2]];
  }, ["self"]),
]]);
_declareMethodList_3(["List"], "Arc", [[
  ["Arc"],
  ["center", "radii", "angles"],
  "eyA6Y2VudGVyIDpyYWRpaSA6YW5nbGVzIHwKCQl1bmNoZWNrZWRBcmMoY2VudGVyLCByYWRpaSwgYW5nbGVzKQoJfQ==",
  sl.annotateFunction(function (_center, _radii, _angles) {
    /* Statements */
    return _uncheckedArc_3(_center, _radii, _angles);
  }, ["center", "radii", "angles"]),
], [
  ["circularArcThrough"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGNpcmNsZSA9IGNpcmNsZVRocm91Z2goc2VsZik7CgkJbGV0IGMgPSBjaXJjbGUuY2VudGVyOwoJCWxldCByID0gY2lyY2xlLnJhZGl1czsKCQlsZXQgW2EsIG0sIGJdID0gc2VsZjsKCQlsZXQgcCA9IGNvdW50ZXJDbG9ja3dpc2VWZWN0b3JBbmdsZShbMSAwXSwgYSAtIGMpOwoJCWxldCBuID0gY291bnRlckNsb2Nrd2lzZVZlY3RvckFuZ2xlKFsxIDBdLCBtIC0gYyk7CgkJbGV0IHEgPSBjb3VudGVyQ2xvY2t3aXNlVmVjdG9yQW5nbGUoWzEgMF0sIGIgLSBjKTsKCQkoKChuIC0gcCkgJSAyLnBpKSArICgocSAtIG4pICUgMi5waSkgPiAyLnBpKS5pZiB7CgkJCUFyYyhjLCBbciwgcl0sIFtxLCBwXSkKCQl9IHsKCQkJQXJjKGMsIFtyLCByXSwgW3AsIHFdKQoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _circle = _circleThrough_1(_self);
    let _c = _center_1(_circle);
    let _r = _radius_1(_circle);
    let __SplVar12 = _assertIsOfSize_2(_self, 3n);
    let _a = _at_2(__SplVar12, 1n);
    let _m = _at_2(__SplVar12, 2n);
    let _b = _at_2(__SplVar12, 3n);
    let _p = _counterClockwiseVectorAngle_2([1n, 0n], _hyphenMinus_2(_a, _c));
    let _n = _counterClockwiseVectorAngle_2([1n, 0n], _hyphenMinus_2(_m, _c));
    let _q = _counterClockwiseVectorAngle_2([1n, 0n], _hyphenMinus_2(_b, _c));
    return _if_3(
      _greaterThanSign_2(
        _plusSign_2(
          _percentSign_2(_hyphenMinus_2(_n, _p), _pi_1(2n)),
          _percentSign_2(_hyphenMinus_2(_q, _n), _pi_1(2n)),
        ),
        _pi_1(2n),
      ),
      sl.annotateFunction(function () {
        /* Statements */
        return _Arc_3(_c, [_r, _r], [_q, _p]);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _Arc_3(_c, [_r, _r], [_p, _q]);
      }, []),
    );
  }, ["self"]),
], [
  ["poincareDiskArc"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IFt0aGV0YTEsIHRoZXRhMl0gPSBzZWxmOwoJCWxldCBkVGhldGEgPSAodGhldGExIC0gdGhldGEyKS5hYnMgLyAyOwoJCWRUaGV0YS5pc1ZlcnlDbG9zZSgxLzIucGkpLmlmIHsKCQkJTGluZShbWzEsIHRoZXRhMV0sIFsxLCB0aGV0YTJdXS5jb2xsZWN0KGZyb21Qb2xhckNvb3JkaW5hdGVzLzEpKQoJCX0gewoJCQlsZXQgdGhldGEgPSAodGhldGExICsgdGhldGEyKSAvIDI7CgkJCWxldCByID0gZFRoZXRhLnRhbjsKCQkJbGV0IHkgPSBkVGhldGEuc2luICogcjsKCQkJbGV0IGJpZ1IgPSBkVGhldGEuc2VjOwoJCQlsZXQgcGhpID0gZFRoZXRhLmNvcy5hcmNTaW47CgkJCWxldCBjeCA9IGJpZ1IgKiB0aGV0YS5jb3M7CgkJCWxldCBjeSA9IGJpZ1IgKiB0aGV0YS5zaW47CgkJCWxldCBjID0gW2N4LCBjeV07CgkJCWxldCBhID0gWzEsIHRoZXRhMl0uZnJvbVBvbGFyQ29vcmRpbmF0ZXM7CgkJCWxldCBiID0gKGMgLT4gW2MgKyBbMSwgMF0sIGFdKS5wbGFuYXJBbmdsZTsKCQkJQXJjKGMsIFtyLCByXSwgW2IsIGIgKyAoMiAqIHBoaSldKQoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let __SplVar13 = _assertIsOfSize_2(_self, 2n);
    let _theta1 = _at_2(__SplVar13, 1n);
    let _theta2 = _at_2(__SplVar13, 2n);
    let _dTheta = _solidus_2(_abs_1(_hyphenMinus_2(_theta1, _theta2)), 2n);
    return _if_3(
      _isVeryClose_2(_dTheta, _pi_1(_Fraction_2(1n, 2n))),
      sl.annotateFunction(function () {
        /* Statements */
        return _Line_1(
          _collect_2([[1n, _theta1], [1n, _theta2]], _fromPolarCoordinates_1),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _theta = _solidus_2(_plusSign_2(_theta1, _theta2), 2n);
        let _r = _tan_1(_dTheta);
        let _y = _asterisk_2(_sin_1(_dTheta), _r);
        let _bigR = _sec_1(_dTheta);
        let _phi = _arcSin_1(_cos_1(_dTheta));
        let _cx = _asterisk_2(_bigR, _cos_1(_theta));
        let _cy = _asterisk_2(_bigR, _sin_1(_theta));
        let _c = [_cx, _cy];
        let _a = _fromPolarCoordinates_1([1n, _theta2]);
        let _b = _planarAngle_1(
          _hyphenMinusGreaterThanSign_2(_c, [_plusSign_2(_c, [1n, 0n]), _a]),
        );
        return _Arc_3(_c, [_r, _r], [
          _b,
          _plusSign_2(_b, _asterisk_2(2n, _phi)),
        ]);
      }, []),
    );
  }, ["self"]),
]]);
_declareType_6(
  "CircularSector",
  false,
  "Arc",
  ["@Object", "@Store", "@Geometry"],
  ["arc"],
  null,
);
_declareMethodList_3(["CircularSector"], "Arc", [[
  ["boundingBox"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5nZW9tZXRyeS5ib3VuZGluZ0JveAoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _boundingBox_1(_geometry_1(_self));
  }, ["self"]),
], [
  ["embeddingDimension"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5hcmMuZW1iZWRkaW5nRGltZW5zaW9uCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _embeddingDimension_1(_arc_1(_self));
  }, ["self"]),
], [
  ["geometry"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGEgPSBzZWxmLmFyYzsKCQlsZXQgW2MsIHAsIHFdID0gYS52ZXJ0ZXhDb29yZGluYXRlczsKCQlHZW9tZXRyeUNvbGxlY3Rpb24oCgkJCVsKCQkJCUxpbmUoW2MsIHBdKSwKCQkJCWEsCgkJCQlMaW5lKFtxLCBjXSkKCQkJXQoJCSkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _a = _arc_1(_self);
    let __SplVar14 = _assertIsOfSize_2(_vertexCoordinates_1(_a), 3n);
    let _c = _at_2(__SplVar14, 1n);
    let _p = _at_2(__SplVar14, 2n);
    let _q = _at_2(__SplVar14, 3n);
    return _GeometryCollection_1([_Line_1([_c, _p]), _a, _Line_1([_q, _c])]);
  }, ["self"]),
], [
  ["svgFragment"],
  ["self", "options"],
  "eyA6c2VsZiA6b3B0aW9ucyB8CgkJc2VsZi5nZW9tZXRyeS5zdmdGcmFnbWVudChvcHRpb25zKQoJfQ==",
  sl.annotateFunction(function (_self, _options) {
    /* Statements */
    return _svgFragment_2(_geometry_1(_self), _options);
  }, ["self", "options"]),
]]);
_declareMethodList_3(["Arc"], "Arc", [[
  ["CircularSector"],
  ["self"],
  "eyA6c2VsZiB8CgkJbmV3Q2lyY3VsYXJTZWN0b3IoKS5pbml0aWFsaXplU2xvdHMoc2VsZikKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _initializeSlots_2(_newCircularSector_0(), _self);
  }, ["self"]),
]]);
_declareType_6(
  "CircularSegment",
  false,
  "Arc",
  ["@Object", "@Store", "@Geometry"],
  ["arc"],
  null,
);
_declareMethodList_3(["CircularSegment"], "Arc", [[
  ["boundingBox"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5nZW9tZXRyeS5ib3VuZGluZ0JveAoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _boundingBox_1(_geometry_1(_self));
  }, ["self"]),
], [
  ["embeddingDimension"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5hcmMuZW1iZWRkaW5nRGltZW5zaW9uCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _embeddingDimension_1(_arc_1(_self));
  }, ["self"]),
], [
  ["geometry"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGEgPSBzZWxmLmFyYzsKCQlsZXQgW18sIHAsIHFdID0gYS52ZXJ0ZXhDb29yZGluYXRlczsKCQlHZW9tZXRyeUNvbGxlY3Rpb24oCgkJCVsKCQkJCUxpbmUoW3AsIHFdKSwKCQkJCWEKCQkJXQoJCSkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _a = _arc_1(_self);
    let __SplVar15 = _assertIsOfSize_2(_vertexCoordinates_1(_a), 3n);
    let __SplUnused16 = _at_2(__SplVar15, 1n);
    let _p = _at_2(__SplVar15, 2n);
    let _q = _at_2(__SplVar15, 3n);
    return _GeometryCollection_1([_Line_1([_p, _q]), _a]);
  }, ["self"]),
], [
  ["svgFragment"],
  ["self", "options"],
  "eyA6c2VsZiA6b3B0aW9ucyB8CgkJc2VsZi5nZW9tZXRyeS5zdmdGcmFnbWVudChvcHRpb25zKQoJfQ==",
  sl.annotateFunction(function (_self, _options) {
    /* Statements */
    return _svgFragment_2(_geometry_1(_self), _options);
  }, ["self", "options"]),
]]);
_declareMethodList_3(["Arc"], "Arc", [[
  ["CircularSegment"],
  ["self"],
  "eyA6c2VsZiB8CgkJbmV3Q2lyY3VsYXJTZWdtZW50KCkuaW5pdGlhbGl6ZVNsb3RzKHNlbGYpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _initializeSlots_2(_newCircularSegment_0(), _self);
  }, ["self"]),
]]);
