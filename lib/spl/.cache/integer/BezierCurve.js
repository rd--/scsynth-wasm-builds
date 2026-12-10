_declareType_6(
  "BezierCurve",
  false,
  "BezierCurve",
  ["@Object", "@Equal", "@Cache", "@Geometry"],
  ["controlPoints", "splineDegree", "cache"],
  "List",
);
_declareMethodList_3(["BezierCurve"], "BezierCurve", [[
  ["approximation"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jYWNoZWQoJ2FwcHJveGltYXRpb24nKSB7CgkJCXNlbGYuY29tcG9uZW50QXBwcm94aW1hdGlvbkxpc3QuY2F0ZW5hdGUKCQl9Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _cached_3(
      _self,
      "approximation",
      sl.annotateFunction(function () {
        /* Statements */
        return _catenate_1(_componentApproximationList_1(_self));
      }, []),
    );
  }, ["self"]),
], [
  ["arcLength"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jYWNoZWQoJ2FyY0xlbmd0aCcpIHsKCQkJc2VsZi5jb21wb25lbnRBcmNMZW5ndGhMaXN0LnN1bQoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _cached_3(
      _self,
      "arcLength",
      sl.annotateFunction(function () {
        /* Statements */
        return _sum_1(_componentArcLengthList_1(_self));
      }, []),
    );
  }, ["self"]),
], [
  ["boundingBox"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb250cm9sUG9pbnRzLmNvb3JkaW5hdGVCb3VuZGluZ0JveAoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _coordinateBoundingBox_1(_controlPoints_1(_self));
  }, ["self"]),
], [
  ["componentApproximationList"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jYWNoZWQoJ2NvbXBvbmVudEFwcHJveGltYXRpb25MaXN0JykgewoJCQlsZXQgbiA9IHNlbGYuY29tcG9uZW50QXBwcm94aW1hdGlvblNpemU7CgkJCXNlbGYuY29tcG9uZW50Q29vcmRpbmF0ZXNMaXN0LmNvbGxlY3QgeyA6ZWFjaCB8CgkJCQllYWNoLmJlemllckFwcHJveGltYXRpb24obikKCQkJfQoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _cached_3(
      _self,
      "componentApproximationList",
      sl.annotateFunction(function () {
        /* Statements */
        let _n = _componentApproximationSize_1(_self);
        return _collect_2(
          _componentCoordinatesList_1(_self),
          sl.annotateFunction(function (_each) {
            /* Statements */
            return _bezierApproximation_2(_each, _n);
          }, ["each"]),
        );
      }, []),
    );
  }, ["self"]),
], [
  ["componentApproximationSize"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zcGxpbmVEZWdyZWUgKiA2NAoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _asterisk_2(_splineDegree_1(_self), 64n);
  }, ["self"]),
], [
  ["componentArcLengthList"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jYWNoZWQoJ2NvbXBvbmVudEFyY0xlbmd0aExpc3QnKSB7CgkJCXNlbGYuY29tcG9uZW50RGlzdGFuY2VMaXN0LmNvbGxlY3QobGFzdC8xKQoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _cached_3(
      _self,
      "componentArcLengthList",
      sl.annotateFunction(function () {
        /* Statements */
        return _collect_2(_componentDistanceList_1(_self), _last_1);
      }, []),
    );
  }, ["self"]),
], [
  ["componentCoordinatesList"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jYWNoZWQoJ2NvbXBvbmVudENvb3JkaW5hdGVzTGlzdCcpIHsKCQkJc2VsZi5jb250cm9sUG9pbnRzLnBhcnRpdGlvbigKCQkJCXNlbGYuc3BsaW5lRGVncmVlICsgMSwKCQkJCXNlbGYuc3BsaW5lRGVncmVlCgkJCSkKCQl9Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _cached_3(
      _self,
      "componentCoordinatesList",
      sl.annotateFunction(function () {
        /* Statements */
        return _partition_3(
          _controlPoints_1(_self),
          _plusSign_2(_splineDegree_1(_self), 1n),
          _splineDegree_1(_self),
        );
      }, []),
    );
  }, ["self"]),
], [
  ["componentCount"],
  ["self"],
  "eyA6c2VsZiB8CgkJKHNlbGYuY29udHJvbFBvaW50cy5zaXplIC0gMSkgLyBzZWxmLnNwbGluZURlZ3JlZQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _solidus_2(
      _hyphenMinus_2(_size_1(_controlPoints_1(_self)), 1n),
      _splineDegree_1(_self),
    );
  }, ["self"]),
], [
  ["componentDerivativesList"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jYWNoZWQoJ2NvbXBvbmVudERlcml2YXRpdmVzTGlzdCcpIHsKCQkJc2VsZi5jb21wb25lbnRDb29yZGluYXRlc0xpc3QuYmV6aWVyRGVyaXZhdGl2ZXMKCQl9Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _cached_3(
      _self,
      "componentDerivativesList",
      sl.annotateFunction(function () {
        /* Statements */
        return _bezierDerivatives_1(_componentCoordinatesList_1(_self));
      }, []),
    );
  }, ["self"]),
], [
  ["componentDistanceList"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jYWNoZWQoJ2NvbXBvbmVudERpc3RhbmNlTGlzdCcpIHsKCQkJc2VsZi5jb21wb25lbnRBcHByb3hpbWF0aW9uTGlzdC5jb2xsZWN0IHsgOmVhY2ggfAoJCQkJZWFjaAoJCQkJLmFkamFjZW50UGFpcnNDb2xsZWN0KGV1Y2xpZGVhbkRpc3RhbmNlLzIpCgkJCQkuZm9sZExpc3QoMCwgKykKCQkJfQoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _cached_3(
      _self,
      "componentDistanceList",
      sl.annotateFunction(function () {
        /* Statements */
        return _collect_2(
          _componentApproximationList_1(_self),
          sl.annotateFunction(function (_each) {
            /* Statements */
            return _foldList_3(
              _adjacentPairsCollect_2(_each, _euclideanDistance_2),
              0n,
              _plusSign_2,
            );
          }, ["each"]),
        );
      }, []),
    );
  }, ["self"]),
], [
  ["distance"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jYWNoZWQoJ2Rpc3RhbmNlJykgewoJCQlsZXQgYW5zd2VyID0gW107CgkJCWxldCBzdW0gPSAwOwoJCQlzZWxmLmNvbXBvbmVudERpc3RhbmNlTGlzdC5jb2xsZWN0IHsgOmVhY2ggfAoJCQkJYW5zd2VyLmFkZEFsbExhc3QhKGVhY2ggKyBzdW0pOwoJCQkJc3VtIDo9IGFuc3dlci5sYXN0CgkJCX07CgkJCWFuc3dlcgoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _cached_3(
      _self,
      "distance",
      sl.annotateFunction(function () {
        /* Statements */
        let _answer = [];
        let _sum = 0n;
        _collect_2(
          _componentDistanceList_1(_self),
          sl.annotateFunction(function (_each) {
            /* Statements */
            _addAllLastInPlace_2(_answer, _plusSign_2(_each, _sum));
            return _sum = _last_1(_answer);
          }, ["each"]),
        );
        return _answer;
      }, []),
    );
  }, ["self"]),
], [
  ["embeddingDimension"],
  ["unused"],
  "eyA6dW51c2VkIHwKCQkyCgl9",
  sl.annotateFunction(function (_unused) {
    /* Statements */
    return 2n;
  }, ["unused"]),
], [
  ["isComposite"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc1ZhbGlkICYgewoJCQlzZWxmLmlzU2ltcGxlLm5vdAoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _ampersand_2(
      _isValid_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _not_1(_isSimple_1(_self));
      }, []),
    );
  }, ["self"]),
], [
  ["isSimple"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb250cm9sUG9pbnRzLnNpemUgPSAoc2VsZi5zcGxpbmVEZWdyZWUgKyAxKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _equalsSign_2(
      _size_1(_controlPoints_1(_self)),
      _plusSign_2(_splineDegree_1(_self), 1n),
    );
  }, ["self"]),
], [
  ["isValid"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb21wb25lbnRDb3VudC5pc0ludGVnZXJWYWx1ZWROdW1iZXIKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _isIntegerValuedNumber_1(_componentCount_1(_self));
  }, ["self"]),
], [
  ["size"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb250cm9sUG9pbnRzLnNpemUKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _size_1(_controlPoints_1(_self));
  }, ["self"]),
], [
  ["svgFragment"],
  ["self", "options"],
  "eyA6c2VsZiA6b3B0aW9ucyB8CgkJbGV0IG4gPSBzZWxmLnNwbGluZURlZ3JlZTsKCQkobiA9IDEpLmlmIHsKCQkJc2VsZi5jb250cm9sUG9pbnRzLkxpbmUuc3ZnRnJhZ21lbnQob3B0aW9ucykKCQl9IHsKCQkJbGV0IHByZWNpc2lvbiA9IG9wdGlvbnNbJ3ByZWNpc2lvbiddOwoJCQlsZXQgcCA9IHNlbGYuY29udHJvbFBvaW50czsKCQkJbGV0IHogPSAobiA9IDIpLmlmIHsKCQkJCSdRICcKCQkJfSB7CgkJCQkobiA9IDMpLmlmIHsKCQkJCQknQyAnCgkJCQl9IHsKCQkJCQlzZWxmLmVycm9yKCdub3QgUSBvciBDJykKCQkJCX0KCQkJfTsKCQkJbGV0IGMgPSBwLmNodW5rc09mRnJvbShuLCAyKTsKCQkJbGV0IGQgPSBbCgkJCQknTSAlLCUnLmZvcm1hdChbCgkJCQkJcFsxXVsxXS5kZWNpbWFsU3RyaW5nVG9TY2FsZShwcmVjaXNpb24pLAoJCQkJCXBbMV1bMl0uZGVjaW1hbFN0cmluZ1RvU2NhbGUocHJlY2lzaW9uKQoJCQkJXSksCgkJCQljLmNvbGxlY3QgeyA6ZWFjaCB8CgkJCQkJeiArKyBlYWNoLmFzU3ZnUG9pbnRMaXN0KG9wdGlvbnMpCgkJCQl9CgkJCV0uc3RyaW5nSm9pbignICcpOwoJCQknPHBhdGggZD0iJSIgLz4nLmZvcm1hdChbZF0pCgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _options) {
    /* Statements */
    let _n = _splineDegree_1(_self);
    return _if_3(
      _equalsSign_2(_n, 1n),
      sl.annotateFunction(function () {
        /* Statements */
        return _svgFragment_2(_Line_1(_controlPoints_1(_self)), _options);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _precision = _at_2(_options, "precision");
        let _p = _controlPoints_1(_self);
        let _z = _if_3(
          _equalsSign_2(_n, 2n),
          sl.annotateFunction(function () {
            /* Statements */
            return "Q ";
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _if_3(
              _equalsSign_2(_n, 3n),
              sl.annotateFunction(function () {
                /* Statements */
                return "C ";
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                return _error_2(_self, "not Q or C");
              }, []),
            );
          }, []),
        );
        let _c = _chunksOfFrom_3(_p, _n, 2n);
        let _d = _stringJoin_2([
          _format_2("M %,%", [
            _decimalStringToScale_2(_at_2(_at_2(_p, 1n), 1n), _precision),
            _decimalStringToScale_2(_at_2(_at_2(_p, 1n), 2n), _precision),
          ]),
          _collect_2(
            _c,
            sl.annotateFunction(function (_each) {
              /* Statements */
              return _plusSignPlusSign_2(
                _z,
                _asSvgPointList_2(_each, _options),
              );
            }, ["each"]),
          ),
        ], " ");
        return _format_2('<path d="%" />', [_d]);
      }, []),
    );
  }, ["self", "options"]),
]]);
_declareMethodList_3(["List"], "BezierCurve", [[
  ["BezierCurve"],
  ["self", "degree"],
  "eyA6c2VsZiA6ZGVncmVlIHwKCQkoc2VsZi5yYW5rID4gMikuaWYgewoJCQlzZWxmLmNvbGxlY3QgeyA6ZWFjaCB8CgkJCQlCZXppZXJDdXJ2ZShlYWNoLCBkZWdyZWUpCgkJCX0KCQl9IHsKCQkJdW5jaGVja2VkQmV6aWVyQ3VydmUoc2VsZiwgZGVncmVlLCBSZWNvcmQoKSkKCQl9Cgl9",
  sl.annotateFunction(function (_self, _degree) {
    /* Statements */
    return _if_3(
      _greaterThanSign_2(_rank_1(_self), 2n),
      sl.annotateFunction(function () {
        /* Statements */
        return _collect_2(
          _self,
          sl.annotateFunction(function (_each) {
            /* Statements */
            return _BezierCurve_2(_each, _degree);
          }, ["each"]),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _uncheckedBezierCurve_3(_self, _degree, _Record_0());
      }, []),
    );
  }, ["self", "degree"]),
], [
  ["approximateCircularArc"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IFtjLCB1LCB2XSA9IHNlbGY7CgkJbGV0IFt4YywgeWNdID0gYzsKCQlsZXQgW3gxLCB5MV0gPSB1OwoJCWxldCBbeDQsIHk0XSA9IHY7CgkJbGV0IGF4ID0geDEgLSB4YzsKCQlsZXQgYXkgPSB5MSAtIHljOwoJCWxldCBieCA9IHg0IC0geGM7CgkJbGV0IGJ5ID0geTQgLSB5YzsKCQlsZXQgcTEgPSAoYXggKiBheCkgKyAoYXkgKiBheSk7CgkJbGV0IHEyID0gcTEgKyAoYXggKiBieCkgKyAoYXkgKiBieSk7CgkJbGV0IGsyID0gKDQgLyAzKSAqICgoMiAqIHExICogcTIpLnNxcnQgLSBxMikgLyAoKGF4ICogYnkpIC0gKGF5ICogYngpKTsKCQlsZXQgeDIgPSB4YyArIGF4IC0gKGsyICogYXkpOwoJCWxldCB5MiA9IHljICsgYXkgKyAoazIgKiBheCk7CgkJbGV0IHgzID0geGMgKyBieCArIChrMiAqIGJ5KTsKCQlsZXQgeTMgPSB5YyArIGJ5IC0gKGsyICogYngpOwoJCUJlemllckN1cnZlKFt4MSB5MTsgeDIgeTI7IHgzIHkzOyB4NCB5NF0sIDMpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let __SplVar1 = _assertIsOfSize_2(_self, 3n);
    let _c = _at_2(__SplVar1, 1n);
    let _u = _at_2(__SplVar1, 2n);
    let _v = _at_2(__SplVar1, 3n);
    let __SplVar2 = _assertIsOfSize_2(_c, 2n);
    let _xc = _at_2(__SplVar2, 1n);
    let _yc = _at_2(__SplVar2, 2n);
    let __SplVar3 = _assertIsOfSize_2(_u, 2n);
    let _x1 = _at_2(__SplVar3, 1n);
    let _y1 = _at_2(__SplVar3, 2n);
    let __SplVar4 = _assertIsOfSize_2(_v, 2n);
    let _x4 = _at_2(__SplVar4, 1n);
    let _y4 = _at_2(__SplVar4, 2n);
    let _ax = _hyphenMinus_2(_x1, _xc);
    let _ay = _hyphenMinus_2(_y1, _yc);
    let _bx = _hyphenMinus_2(_x4, _xc);
    let _by = _hyphenMinus_2(_y4, _yc);
    let _q1 = _plusSign_2(_asterisk_2(_ax, _ax), _asterisk_2(_ay, _ay));
    let _q2 = _plusSign_2(
      _plusSign_2(_q1, _asterisk_2(_ax, _bx)),
      _asterisk_2(_ay, _by),
    );
    let _k2 = _solidus_2(
      _asterisk_2(
        _solidus_2(4n, 3n),
        _hyphenMinus_2(_sqrt_1(_asterisk_2(_asterisk_2(2n, _q1), _q2)), _q2),
      ),
      _hyphenMinus_2(_asterisk_2(_ax, _by), _asterisk_2(_ay, _bx)),
    );
    let _x2 = _hyphenMinus_2(_plusSign_2(_xc, _ax), _asterisk_2(_k2, _ay));
    let _y2 = _plusSign_2(_plusSign_2(_yc, _ay), _asterisk_2(_k2, _ax));
    let _x3 = _plusSign_2(_plusSign_2(_xc, _bx), _asterisk_2(_k2, _by));
    let _y3 = _hyphenMinus_2(_plusSign_2(_yc, _by), _asterisk_2(_k2, _bx));
    return _BezierCurve_2([[_x1, _y1], [_x2, _y2], [_x3, _y3], [_x4, _y4]], 3n);
  }, ["self"]),
], [
  ["approximateCircularArc"],
  ["c", "r", "a"],
  "eyA6YyA6ciA6YSB8CgkJbGV0IFthMSwgYTJdID0gYTsKCQlsZXQgdSA9IFtyIGExXS5mcm9tUG9sYXJDb29yZGluYXRlczsKCQlsZXQgdiA9IFtyIGEyXS5mcm9tUG9sYXJDb29yZGluYXRlczsKCQlbYywgdSwgdl0uYXBwcm94aW1hdGVDaXJjdWxhckFyYwoJfQ==",
  sl.annotateFunction(function (_c, _r, _a) {
    /* Statements */
    let __SplVar5 = _assertIsOfSize_2(_a, 2n);
    let _a1 = _at_2(__SplVar5, 1n);
    let _a2 = _at_2(__SplVar5, 2n);
    let _u = _fromPolarCoordinates_1([_r, _a1]);
    let _v = _fromPolarCoordinates_1([_r, _a2]);
    return _approximateCircularArc_1([_c, _u, _v]);
  }, ["c", "r", "a"]),
], [
  ["bezierApproximation"],
  ["self", "size"],
  "eyA6c2VsZiA6c2l6ZSB8CgkJKDAgLS0gMSkuZGlzY3JldGl6ZShzaXplKS5jb2xsZWN0KAoJCQlzZWxmLmJlemllckZ1bmN0aW9uCgkJKQoJfQ==",
  sl.annotateFunction(function (_self, _size) {
    /* Statements */
    return _collect_2(
      _discretize_2(_hyphenMinusHyphenMinus_2(0n, 1n), _size),
      _bezierFunction_1(_self),
    );
  }, ["self", "size"]),
], [
  ["bezierDerivatives"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGFuc3dlciA9IFtdOwoJCWxldCBwID0gc2VsZjsKCQlwLnNpemUuZG93blRvRG8oMikgeyA6ZCB8CgkJCWxldCBjID0gZCAtIDE7CgkJCWxldCBxID0gW107CgkJCTEudG9EbyhjKSB7IDpqIHwKCQkJCXEuYWRkIShjICogKHBbaiArIDFdIC0gcFtqXSkpCgkJCX07CgkJCWFuc3dlci5hZGQhKHEpOwoJCQlwIDo9IHEKCQl9OwoJCWFuc3dlcgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _answer = [];
    let _p = _self;
    _downToDo_3(
      _size_1(_p),
      2n,
      sl.annotateFunction(function (_d) {
        /* Statements */
        let _c = _hyphenMinus_2(_d, 1n);
        let _q = [];
        _toDo_3(
          1n,
          _c,
          sl.annotateFunction(function (_j) {
            /* Statements */
            return _addInPlace_2(
              _q,
              _asterisk_2(
                _c,
                _hyphenMinus_2(_at_2(_p, _plusSign_2(_j, 1n)), _at_2(_p, _j)),
              ),
            );
          }, ["j"]),
        );
        _addInPlace_2(_answer, _q);
        return _p = _q;
      }, ["d"]),
    );
    return _answer;
  }, ["self"]),
], [
  ["bezierDistanceTable"],
  ["self", "size"],
  "eyA6c2VsZiA6c2l6ZSB8CgkJbGV0IG11TGlzdCA9ICgwIC0tIDEpLmRpc2NyZXRpemUoc2l6ZSk7CgkJWwoJCQltdUxpc3QsCgkJCW11TGlzdAoJCQkuY29sbGVjdChzZWxmLmJlemllckZ1bmN0aW9uKQoJCQkuYWRqYWNlbnRQYWlyc0NvbGxlY3QoZXVjbGlkZWFuRGlzdGFuY2UvMikKCQkJLmZvbGRMaXN0KDAsICspCgkJXQoJfQ==",
  sl.annotateFunction(function (_self, _size) {
    /* Statements */
    let _muList = _discretize_2(_hyphenMinusHyphenMinus_2(0n, 1n), _size);
    return [
      _muList,
      _foldList_3(
        _adjacentPairsCollect_2(
          _collect_2(_muList, _bezierFunction_1(_self)),
          _euclideanDistance_2,
        ),
        0n,
        _plusSign_2,
      ),
    ];
  }, ["self", "size"]),
], [
  ["bezierFunction"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zaXplLmNhc2VPZihbCgkJCTIgLT4geyB7IDp4IHwgc2VsZi5saW5lYXJCZXppZXJGdW5jdGlvbkF0KHgpIH0gfSwKCQkJMyAtPiB7IHsgOnggfCBzZWxmLnF1YWRyYXRpY0JlemllckZ1bmN0aW9uQXQoeCkgfSB9LAoJCQk0IC0+IHsgeyA6eCB8IHNlbGYuY3ViaWNCZXppZXJGdW5jdGlvbkF0KHgpIH0gfQoJCV0pIHsKCQkJeyA6eCB8IHNlbGYuZGVDYXN0ZWxqYXVzQWxnb3JpdGhtKHgpIH0KCQl9Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _caseOf_3(
      _size_1(_self),
      [
        _hyphenMinusGreaterThanSign_2(
          2n,
          sl.annotateFunction(function () {
            /* Statements */
            return sl.annotateFunction(function (_x) {
              /* Statements */
              return _linearBezierFunctionAt_2(_self, _x);
            }, ["x"]);
          }, []),
        ),
        _hyphenMinusGreaterThanSign_2(
          3n,
          sl.annotateFunction(function () {
            /* Statements */
            return sl.annotateFunction(function (_x) {
              /* Statements */
              return _quadraticBezierFunctionAt_2(_self, _x);
            }, ["x"]);
          }, []),
        ),
        _hyphenMinusGreaterThanSign_2(
          4n,
          sl.annotateFunction(function () {
            /* Statements */
            return sl.annotateFunction(function (_x) {
              /* Statements */
              return _cubicBezierFunctionAt_2(_self, _x);
            }, ["x"]);
          }, []),
        ),
      ],
      sl.annotateFunction(function () {
        /* Statements */
        return sl.annotateFunction(function (_x) {
          /* Statements */
          return _deCasteljausAlgorithm_2(_self, _x);
        }, ["x"]);
      }, []),
    );
  }, ["self"]),
], [
  ["bezierFunctionAt"],
  ["self", "x"],
  "eyA6c2VsZiA6eCB8CgkJbGV0IGYvMSA9IHNlbGYuYmV6aWVyRnVuY3Rpb247CgkJZih4KQoJfQ==",
  sl.annotateFunction(function (_self, _x) {
    /* Statements */
    let _f_1 = _bezierFunction_1(_self);
    sl.splArityCheck(_f_1, 1, "Initializer: _f_1");
    return _f_1(_x);
  }, ["self", "x"]),
], [
  ["bezierFunctionAtBernsteinBasis"],
  ["self", "x"],
  "eyA6c2VsZiA6eCB8CgkJbGV0IG4gPSBzZWxmLnNpemUgLSAxOwoJCWxldCBiID0gMC50byhuKS5jb2xsZWN0IHsgOmQgfAoJCQluLmJlcm5zdGVpbkJhc2lzKGQsIHgpCgkJfTsKCQkoYiAqIHNlbGYpLnN1bQoJfQ==",
  sl.annotateFunction(function (_self, _x) {
    /* Statements */
    let _n = _hyphenMinus_2(_size_1(_self), 1n);
    let _b = _collect_2(
      _to_2(0n, _n),
      sl.annotateFunction(function (_d) {
        /* Statements */
        return _bernsteinBasis_3(_n, _d, _x);
      }, ["d"]),
    );
    return _sum_1(_asterisk_2(_b, _self));
  }, ["self", "x"]),
], [
  ["bezierHull"],
  ["self", "x"],
  "eyA6c2VsZiA6eCB8CgkJbGV0IHAgPSBzZWxmOwoJCWxldCBxID0gcC5jb3B5OwoJCWxldCBpID0gcC5zaXplICsgMTsKCQl7IHAuc2l6ZSA+IDEgfS53aGlsZVRydWUgewoJCQlsZXQgciA9IFtdOwoJCQlsZXQgbCA9IHAuc2l6ZSAtIDE7CgkJCTEudG9EbyhwLnNpemUgLSAxKSB7IDpqIHwKCQkJCWxldCB6ID0gbGluZWFySW50ZXJwb2xhdGlvbihwW2pdLCBwW2ogKyAxXSwgeCk7CgkJCQlxLmFkZExhc3QhKHopOwoJCQkJci5hZGRMYXN0ISh6KQoJCQl9OwoJCQlwIDo9IHIKCQl9OwoJCXEKCX0=",
  sl.annotateFunction(function (_self, _x) {
    /* Statements */
    let _p = _self;
    let _q = _copy_1(_p);
    let _i = _plusSign_2(_size_1(_p), 1n);
    _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _greaterThanSign_2(_size_1(_p), 1n);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _r = [];
        let _l = _hyphenMinus_2(_size_1(_p), 1n);
        _toDo_3(
          1n,
          _hyphenMinus_2(_size_1(_p), 1n),
          sl.annotateFunction(function (_j) {
            /* Statements */
            let _z = _linearInterpolation_3(
              _at_2(_p, _j),
              _at_2(_p, _plusSign_2(_j, 1n)),
              _x,
            );
            _addLastInPlace_2(_q, _z);
            return _addLastInPlace_2(_r, _z);
          }, ["j"]),
        );
        return _p = _r;
      }, []),
    );
    return _q;
  }, ["self", "x"]),
], [
  ["bezierSplitAt"],
  ["self", "x"],
  "eyA6c2VsZiA6eCB8CgkJbGV0IGxlZnQgPSBbXTsKCQlsZXQgcmlnaHQgPSBbXTsKCQlsZXQgZGVDYXN0ZWxqYXVzID0geyA6cCA6dCB8CgkJCShwLnNpemUgPSAxKS5pZiB7CgkJCQlsZWZ0LmFkZExhc3QhKHBbMV0pOwoJCQkJcmlnaHQuYWRkRmlyc3QhKHBbMV0pCgkJCX0gewoJCQkJbGV0IGsgPSBwLnNpemUgLSAxOwoJCQkJMS50byhrKS5jb2xsZWN0IHsgOmkgfAoJCQkJCShpID0gMSkuaWZUcnVlIHsKCQkJCQkJbGVmdC5hZGRMYXN0IShwW2ldKQoJCQkJCX07CgkJCQkJKGkgPSBrKS5pZlRydWUgewoJCQkJCQlyaWdodC5hZGRGaXJzdCEocFtpICsgMV0pCgkJCQkJfTsKCQkJCQkoKDEgLSB0KSAqIHBbaV0pICsgKHQgKiBwW2kgKyAxXSkKCQkJCX0uZGVDYXN0ZWxqYXVzKHQpCgkJCX0KCQl9OwoJCWRlQ2FzdGVsamF1cyhzZWxmLCB4KTsKCQlbbGVmdCwgcmlnaHRdCgl9",
  sl.annotateFunction(function (_self, _x) {
    /* Statements */
    let _left = [];
    let _right = [];
    let _deCasteljaus_2 = sl.annotateFunction(function (_p, _t) {
      /* Statements */
      return _if_3(
        _equalsSign_2(_size_1(_p), 1n),
        sl.annotateFunction(function () {
          /* Statements */
          _addLastInPlace_2(_left, _at_2(_p, 1n));
          return _addFirstInPlace_2(_right, _at_2(_p, 1n));
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          let _k = _hyphenMinus_2(_size_1(_p), 1n);
          return _deCasteljaus_2(
            _collect_2(
              _to_2(1n, _k),
              sl.annotateFunction(function (_i) {
                /* Statements */
                _ifTrue_2(
                  _equalsSign_2(_i, 1n),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _addLastInPlace_2(_left, _at_2(_p, _i));
                  }, []),
                );
                _ifTrue_2(
                  _equalsSign_2(_i, _k),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _addFirstInPlace_2(
                      _right,
                      _at_2(_p, _plusSign_2(_i, 1n)),
                    );
                  }, []),
                );
                return _plusSign_2(
                  _asterisk_2(_hyphenMinus_2(1n, _t), _at_2(_p, _i)),
                  _asterisk_2(_t, _at_2(_p, _plusSign_2(_i, 1n))),
                );
              }, ["i"]),
            ),
            _t,
          );
        }, []),
      );
    }, ["p", "t"]);
    sl.splArityCheck(_deCasteljaus_2, 2, "Initializer: _deCasteljaus_2");
    _deCasteljaus_2(_self, _x);
    return [_left, _right];
  }, ["self", "x"]),
], [
  ["bezierTrace"],
  ["self", "size"],
  "eyA6c2VsZiA6c2l6ZSB8CgkJbGV0IFttdUxpc3QsIGRdID0gc2VsZi5iZXppZXJEaXN0YW5jZVRhYmxlKHNpemUpOwoJCWxldCBhcmNMZW5ndGggPSBkLmxhc3Q7CgkJKDAuMCAtLSBhcmNMZW5ndGgpLmRpc2NyZXRpemUoc2l6ZSkuY29sbGVjdCgKCQkJc2VsZi5iZXppZXJGdW5jdGlvbi5jb21wb3NlTGVmdCgKCQkJCWQubGluZWFySW50ZXJwb2xhdG9yKG11TGlzdCkKCQkJKQoJCSkKCX0=",
  sl.annotateFunction(function (_self, _size) {
    /* Statements */
    let __SplVar6 = _assertIsOfSize_2(_bezierDistanceTable_2(_self, _size), 2n);
    let _muList = _at_2(__SplVar6, 1n);
    let _d = _at_2(__SplVar6, 2n);
    let _arcLength = _last_1(_d);
    return _collect_2(
      _discretize_2(_hyphenMinusHyphenMinus_2(0.0, _arcLength), _size),
      _composeLeft_2(
        _bezierFunction_1(_self),
        _linearInterpolator_2(_d, _muList),
      ),
    );
  }, ["self", "size"]),
], [
  ["cubicBezierFunctionAt"],
  ["self", "x"],
  "eyA6c2VsZiA6eCB8CgkJbGV0IFtwMSwgcDIsIHAzLCBwNF0gPSBzZWxmOwoJCWxldCB1ID0gMS4wIC0geDsKCQlsZXQgeDIgPSB4ICogeDsKCQlsZXQgeDMgPSB4MiAqIHg7CgkJbGV0IHUyID0gdSAqIHU7CgkJbGV0IHUzID0gdTIgKiB1OwoJCShwMSAqIHUzKSArIChwMiAqICgzLjAgKiB1MiAqIHgpKSArIChwMyAqICgzLjAgKiB1ICogeDIpKSArIChwNCAqIHgzKQoJfQ==",
  sl.annotateFunction(function (_self, _x) {
    /* Statements */
    let __SplVar7 = _assertIsOfSize_2(_self, 4n);
    let _p1 = _at_2(__SplVar7, 1n);
    let _p2 = _at_2(__SplVar7, 2n);
    let _p3 = _at_2(__SplVar7, 3n);
    let _p4 = _at_2(__SplVar7, 4n);
    let _u = _hyphenMinus_2(1.0, _x);
    let _x2 = _asterisk_2(_x, _x);
    let _x3 = _asterisk_2(_x2, _x);
    let _u2 = _asterisk_2(_u, _u);
    let _u3 = _asterisk_2(_u2, _u);
    return _plusSign_2(
      _plusSign_2(
        _plusSign_2(
          _asterisk_2(_p1, _u3),
          _asterisk_2(_p2, _asterisk_2(_asterisk_2(3.0, _u2), _x)),
        ),
        _asterisk_2(_p3, _asterisk_2(_asterisk_2(3.0, _u), _x2)),
      ),
      _asterisk_2(_p4, _x3),
    );
  }, ["self", "x"]),
], [
  ["deCasteljausAlgorithm"],
  ["self", "x"],
  "eyA6c2VsZiA6eCB8CgkJKHNlbGYuc2l6ZSA9IDFMKS5pZiB7CgkJCXNlbGZbMUxdCgkJfSB7CgkJCTFMLnRvKHNlbGYuc2l6ZSAtIDFMKS5jb2xsZWN0IHsgOmkgfAoJCQkJKCgxLjAgLSB4KSAqIHNlbGZbaV0pICsgKHggKiBzZWxmW2kgKyAxTF0pCgkJCX0uZGVDYXN0ZWxqYXVzQWxnb3JpdGhtKHgpCgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _x) {
    /* Statements */
    return _if_3(
      _equalsSign_2(_size_1(_self), 1n),
      sl.annotateFunction(function () {
        /* Statements */
        return _at_2(_self, 1n);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _deCasteljausAlgorithm_2(
          _collect_2(
            _to_2(1n, _hyphenMinus_2(_size_1(_self), 1n)),
            sl.annotateFunction(function (_i) {
              /* Statements */
              return _plusSign_2(
                _asterisk_2(_hyphenMinus_2(1.0, _x), _at_2(_self, _i)),
                _asterisk_2(_x, _at_2(_self, _plusSign_2(_i, 1n))),
              );
            }, ["i"]),
          ),
          _x,
        );
      }, []),
    );
  }, ["self", "x"]),
], [
  ["linearBezierFunctionAt"],
  ["self", "x"],
  "eyA6c2VsZiA6eCB8CgkJbGV0IFtwMSwgcDJdID0gc2VsZjsKCQlsZXQgdSA9IDEgLSB4OwoJCShwMSAqIHUpICsgKHAyICogeCkKCX0=",
  sl.annotateFunction(function (_self, _x) {
    /* Statements */
    let __SplVar8 = _assertIsOfSize_2(_self, 2n);
    let _p1 = _at_2(__SplVar8, 1n);
    let _p2 = _at_2(__SplVar8, 2n);
    let _u = _hyphenMinus_2(1n, _x);
    return _plusSign_2(_asterisk_2(_p1, _u), _asterisk_2(_p2, _x));
  }, ["self", "x"]),
], [
  ["quadraticBezierFunctionAt"],
  ["self", "x"],
  "eyA6c2VsZiA6eCB8CgkJbGV0IFtwMSwgcDIsIHAzXSA9IHNlbGY7CgkJbGV0IHgyID0geCAqIHg7CgkJbGV0IHUgPSAxIC0geDsKCQlsZXQgdTIgPSB1ICogdTsKCQkocDEgKiB1MikgKyAocDIgKiAyICogdSAqIHgpICsgKHAzICogeDIpCgl9",
  sl.annotateFunction(function (_self, _x) {
    /* Statements */
    let __SplVar9 = _assertIsOfSize_2(_self, 3n);
    let _p1 = _at_2(__SplVar9, 1n);
    let _p2 = _at_2(__SplVar9, 2n);
    let _p3 = _at_2(__SplVar9, 3n);
    let _x2 = _asterisk_2(_x, _x);
    let _u = _hyphenMinus_2(1n, _x);
    let _u2 = _asterisk_2(_u, _u);
    return _plusSign_2(
      _plusSign_2(
        _asterisk_2(_p1, _u2),
        _asterisk_2(_asterisk_2(_asterisk_2(_p2, 2n), _u), _x),
      ),
      _asterisk_2(_p3, _x2),
    );
  }, ["self", "x"]),
], [
  ["quadraticBezierToCubicBezier"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IFtxMSwgcTIsIHEzXSA9IHNlbGY7CgkJbGV0IGMxID0gcTE7CgkJbGV0IGMyID0gcTEgKyAoKHEyIC0gcTEpICogKDIgLyAzKSk7CgkJbGV0IGMzID0gcTMgKyAoKHEyIC0gcTMpICogKDIgLyAzKSk7CgkJbGV0IGM0ID0gcTM7CgkJW2MxLCBjMiwgYzMsIGM0XQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let __SplVar10 = _assertIsOfSize_2(_self, 3n);
    let _q1 = _at_2(__SplVar10, 1n);
    let _q2 = _at_2(__SplVar10, 2n);
    let _q3 = _at_2(__SplVar10, 3n);
    let _c1 = _q1;
    let _c2 = _plusSign_2(
      _q1,
      _asterisk_2(_hyphenMinus_2(_q2, _q1), _solidus_2(2n, 3n)),
    );
    let _c3 = _plusSign_2(
      _q3,
      _asterisk_2(_hyphenMinus_2(_q2, _q3), _solidus_2(2n, 3n)),
    );
    let _c4 = _q3;
    return [_c1, _c2, _c3, _c4];
  }, ["self"]),
]]);
