_declareType_6(
  "HexagonalCoordinates",
  false,
  "HexagonalCoordinates",
  ["@Object", "@Store", "@Equal"],
  ["coordinates"],
  "List",
);
_declareMethodList_3(["HexagonalCoordinates"], "HexagonalCoordinates", [[
  ["CartesianCoordinates"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZgoJCS5jb29yZGluYXRlcwoJCS5mcm9tSGV4YWdvbmFsQ29vcmRpbmF0ZXMKCQkuQ2FydGVzaWFuQ29vcmRpbmF0ZXMKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _CartesianCoordinates_1(
      _fromHexagonalCoordinates_1(_coordinates_1(_self)),
    );
  }, ["self"]),
], [
  ["diagonalNeighbourVectors"],
  ["unused"],
  "eyA6dW51c2VkIHwKCQlbCgkJCSsyTCAtMUwgLTFMOwoJCQkrMUwgLTJMICsxTDsKCQkJLTFMIC0xTCArMkw7CgkJCS0yTCArMUwgKzFMOwoJCQktMUwgKzJMIC0xTDsKCQkJKzFMICsxTCAtMkwKCQldCgl9",
  sl.annotateFunction(function (_unused) {
    /* Statements */
    return [[2n, -1n, -1n], [1n, -2n, 1n], [-1n, -1n, 2n], [-2n, 1n, 1n], [
      -1n,
      2n,
      -1n,
    ], [1n, 1n, -2n]];
  }, ["unused"]),
], [
  ["diagonalNeighbours"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGMgPSBzZWxmLmNvb3JkaW5hdGVzOwoJCXNlbGYuZGlhZ29uYWxOZWlnaGJvdXJWZWN0b3JzLmNvbGxlY3QgeyA6ZWFjaCB8CgkJCUhleGFnb25hbENvb3JkaW5hdGVzKGMgKyBlYWNoKQoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _c = _coordinates_1(_self);
    return _collect_2(
      _diagonalNeighbourVectors_1(_self),
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _HexagonalCoordinates_1(_plusSign_2(_c, _each));
      }, ["each"]),
    );
  }, ["self"]),
], [
  ["euclideanDistance"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJbGV0IFtxMSwgcjEsIF9dID0gc2VsZi5jb29yZGluYXRlczsKCQlsZXQgW3EyLCByMiwgX10gPSBvcGVyYW5kLmNvb3JkaW5hdGVzOwoJCSgocTIgLSBxMSkuc3F1YXJlICsgKHIyIC0gcjEpLnNxdWFyZSArICgocTIgLSBxMSkgKiAocjIgLSByMSkpKS5zcXJ0Cgl9",
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    let __SplVar1 = _assertIsOfSize_2(_coordinates_1(_self), 3n);
    let _q1 = _at_2(__SplVar1, 1n);
    let _r1 = _at_2(__SplVar1, 2n);
    let __SplUnused7 = _at_2(__SplVar1, 3n);
    let __SplVar2 = _assertIsOfSize_2(_coordinates_1(_operand), 3n);
    let _q2 = _at_2(__SplVar2, 1n);
    let _r2 = _at_2(__SplVar2, 2n);
    let __SplUnused8 = _at_2(__SplVar2, 3n);
    return _sqrt_1(
      _plusSign_2(
        _plusSign_2(
          _square_1(_hyphenMinus_2(_q2, _q1)),
          _square_1(_hyphenMinus_2(_r2, _r1)),
        ),
        _asterisk_2(_hyphenMinus_2(_q2, _q1), _hyphenMinus_2(_r2, _r1)),
      ),
    );
  }, ["self", "operand"]),
], [
  ["manhattanDistance"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJKHNlbGYgLSBvcGVyYW5kKS5jb29yZGluYXRlcy5hYnMubWF4Cgl9",
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    return _max_1(_abs_1(_coordinates_1(_hyphenMinus_2(_self, _operand))));
  }, ["self", "operand"]),
], [
  ["nearestNeighbourVectors"],
  ["unused"],
  "eyA6dW51c2VkIHwKCQlbCgkJCSsxTCAwTCAtMUw7CgkJCSsxTCAtMUwgMEw7CgkJCTBMIC0xTCArMUw7CgkJCS0xTCAwTCArMUw7CgkJCS0xTCArMUwgMEw7CgkJCTBMICsxTCAtMUwKCQldCgl9",
  sl.annotateFunction(function (_unused) {
    /* Statements */
    return [[1n, 0n, -1n], [1n, -1n, 0n], [0n, -1n, 1n], [-1n, 0n, 1n], [
      -1n,
      1n,
      0n,
    ], [0n, 1n, -1n]];
  }, ["unused"]),
], [
  ["nearestNeighbours"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGMgPSBzZWxmLmNvb3JkaW5hdGVzOwoJCXNlbGYubmVhcmVzdE5laWdoYm91clZlY3RvcnMuY29sbGVjdCB7IDplYWNoIHwKCQkJSGV4YWdvbmFsQ29vcmRpbmF0ZXMoYyArIGVhY2gpCgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _c = _coordinates_1(_self);
    return _collect_2(
      _nearestNeighbourVectors_1(_self),
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _HexagonalCoordinates_1(_plusSign_2(_c, _each));
      }, ["each"]),
    );
  }, ["self"]),
], [
  ["plus", "plusSign"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJb3BlcmFuZC5pc0hleGFnb25hbENvb3JkaW5hdGVzLmlmIHsKCQkJSGV4YWdvbmFsQ29vcmRpbmF0ZXMoc2VsZi5jb29yZGluYXRlcyArIG9wZXJhbmQuY29vcmRpbmF0ZXMpCgkJfSB7CgkJCXNlbGYuZXJyb3IoJ0hleGFnb25hbENvb3JkaW5hdGVzPj4rJykKCQl9Cgl9",
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    return _if_3(
      _isHexagonalCoordinates_1(_operand),
      sl.annotateFunction(function () {
        /* Statements */
        return _HexagonalCoordinates_1(
          _plusSign_2(_coordinates_1(_self), _coordinates_1(_operand)),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "HexagonalCoordinates>>+");
      }, []),
    );
  }, ["self", "operand"]),
], [
  ["round"],
  ["self"],
  "eyA6c2VsZiB8CgkJSGV4YWdvbmFsQ29vcmRpbmF0ZXMoCgkJCXNlbGYuY29vcmRpbmF0ZXMucm91bmRlZEhleGFnb25hbENvb3JkaW5hdGVzCgkJKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _HexagonalCoordinates_1(
      _roundedHexagonalCoordinates_1(_coordinates_1(_self)),
    );
  }, ["self"]),
], [
  ["subtract", "hyphenMinus"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJb3BlcmFuZC5pc0hleGFnb25hbENvb3JkaW5hdGVzLmlmIHsKCQkJSGV4YWdvbmFsQ29vcmRpbmF0ZXMoc2VsZi5jb29yZGluYXRlcyAtIG9wZXJhbmQuY29vcmRpbmF0ZXMpCgkJfSB7CgkJCXNlbGYuZXJyb3IoJ0hleGFnb25hbENvb3JkaW5hdGVzPj4tJykKCQl9Cgl9",
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    return _if_3(
      _isHexagonalCoordinates_1(_operand),
      sl.annotateFunction(function () {
        /* Statements */
        return _HexagonalCoordinates_1(
          _hyphenMinus_2(_coordinates_1(_self), _coordinates_1(_operand)),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "HexagonalCoordinates>>-");
      }, []),
    );
  }, ["self", "operand"]),
], [
  ["times", "asterisk"],
  ["self", "aNumber"],
  "eyA6c2VsZiA6YU51bWJlciB8CgkJSGV4YWdvbmFsQ29vcmRpbmF0ZXMoc2VsZi5jb29yZGluYXRlcyAqIGFOdW1iZXIpCgl9",
  sl.annotateFunction(function (_self, _aNumber) {
    /* Statements */
    return _HexagonalCoordinates_1(
      _asterisk_2(_coordinates_1(_self), _aNumber),
    );
  }, ["self", "aNumber"]),
]]);
_declareMethodList_3(["List"], "HexagonalCoordinates", [[
  ["HexagonalCoordinates"],
  ["self"],
  "eyA6c2VsZiB8CgkJKHNlbGYuc2l6ZSA9IDIpLmlmVHJ1ZSB7CgkJCXNlbGYuYWRkTGFzdCEoMCAtIHNlbGZbMV0gLSBzZWxmWzJdKQoJCX07CgkJKHNlbGYuc2l6ZSA9IDMpLmlmIHsKCQkJdW5jaGVja2VkSGV4YWdvbmFsQ29vcmRpbmF0ZXMoc2VsZikKCQl9IHsKCQkJc2VsZi5lcnJvcignSGV4YWdvbmFsQ29vcmRpbmF0ZXM6IGludmFsaWQgcGFyYW1ldGVycycpCgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    _ifTrue_2(
      _equalsSign_2(_size_1(_self), 2n),
      sl.annotateFunction(function () {
        /* Statements */
        return _addLastInPlace_2(
          _self,
          _hyphenMinus_2(
            _hyphenMinus_2(0n, _at_2(_self, 1n)),
            _at_2(_self, 2n),
          ),
        );
      }, []),
    );
    return _if_3(
      _equalsSign_2(_size_1(_self), 3n),
      sl.annotateFunction(function () {
        /* Statements */
        return _uncheckedHexagonalCoordinates_1(_self);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "HexagonalCoordinates: invalid parameters");
      }, []),
    );
  }, ["self"]),
]]);
_declareMethodList_3(["List"], "HexagonalCoordinates", [[
  ["fromHexagonalCoordinates"],
  ["self", "theta"],
  "eyA6c2VsZiA6dGhldGEgfAoJCWxldCBtID0gMy5zcXJ0OwoJCWxldCBiYXNpc1ZlY3RvcnMgPSBbW20sIHRoZXRhXSwgW20sIHRoZXRhICsgNjAuZGVncmVlXV0uZnJvbVBvbGFyQ29vcmRpbmF0ZXM7CgkJc2VsZi5hdFZlY3Rvck9yRWxlbWVudHdpc2UgeyA6diB8CgkJCVsyIDNdLmluY2x1ZGVzKHYuc2l6ZSkuaWYgewoJCQkJbGV0IHEgPSB2WzFdOwoJCQkJbGV0IHIgPSB2WzJdOwoJCQkJKHEgKiBiYXNpc1ZlY3RvcnNbMV0pICsgKHIgKiBiYXNpc1ZlY3RvcnNbMl0pCgkJCX0gewoJCQkJc2VsZi5lcnJvcignZnJvbUhleGFnb25hbENvb3JkaW5hdGVzOiBpbnZhbGlkIGNvb3JkaW5hdGVzJykKCQkJfQoJCX0KCX0=",
  sl.annotateFunction(function (_self, _theta) {
    /* Statements */
    let _m = _sqrt_1(3n);
    let _basisVectors = _fromPolarCoordinates_1([[_m, _theta], [
      _m,
      _plusSign_2(_theta, _degree_1(60n)),
    ]]);
    return _atVectorOrElementwise_2(
      _self,
      sl.annotateFunction(function (_v) {
        /* Statements */
        return _if_3(
          _includes_2([2n, 3n], _size_1(_v)),
          sl.annotateFunction(function () {
            /* Statements */
            let _q = _at_2(_v, 1n);
            let _r = _at_2(_v, 2n);
            return _plusSign_2(
              _asterisk_2(_q, _at_2(_basisVectors, 1n)),
              _asterisk_2(_r, _at_2(_basisVectors, 2n)),
            );
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _error_2(
              _self,
              "fromHexagonalCoordinates: invalid coordinates",
            );
          }, []),
        );
      }, ["v"]),
    );
  }, ["self", "theta"]),
], [
  ["fromHexagonalCoordinates"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5mcm9tSGV4YWdvbmFsQ29vcmRpbmF0ZXMoMCkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _fromHexagonalCoordinates_2(_self, 0n);
  }, ["self"]),
], [
  ["polygonalHexagonalGrid"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHAgPSBQb2x5Z29uKHNlbGYpOwoJCWxldCBiID0gc2VsZi5jb29yZGluYXRlQm91bmRpbmdCb3g7CgkJbGV0IGFuc3dlciA9IFtdOwoJCWxldCBbeDEsIHkxXSA9IGJbMV07CgkJbGV0IFt4MiwgeTJdID0gYlsyXTsKCQlsZXQgbSA9IDEgLyAzLnNxcnQ7CgkJbGV0IGsgPSAzOwoJCSh5MSAtIGspLnRvRG8oeTIgKyBrKSB7IDpyIHwKCQkJbGV0IHJPZmZzZXQgPSAociAvIDIpLmZsb29yOwoJCQkoeDEgLSByT2Zmc2V0IC0gaykudG9Ebyh4MiAtIHJPZmZzZXQgKyBrKSB7IDpxIHwKCQkJCWxldCBzID0gMCAtIHEgLSByOwoJCQkJbGV0IGMgPSBbcSwgciwgc10uZnJvbUhleGFnb25hbENvb3JkaW5hdGVzICogMC41OwoJCQkJbGV0IGggPSA2LnJlZ3VsYXJQb2x5Z29uKGMsIDAuNSwgMC41LnBpKTsKCQkJCWgudmVydGV4Q29vcmRpbmF0ZXMuYW55U2F0aXNmeSB7IDplYWNoIHwKCQkJCQlwLmNvbnRhaW5zUG9pbnQoZWFjaCkKCQkJCX0uaWZUcnVlIHsKCQkJCQlhbnN3ZXIuYWRkIShoKQoJCQkJfQoJCQl9CgkJfTsKCQlhbnN3ZXIKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _p = _Polygon_1(_self);
    let _b = _coordinateBoundingBox_1(_self);
    let _answer = [];
    let __SplVar3 = _assertIsOfSize_2(_at_2(_b, 1n), 2n);
    let _x1 = _at_2(__SplVar3, 1n);
    let _y1 = _at_2(__SplVar3, 2n);
    let __SplVar4 = _assertIsOfSize_2(_at_2(_b, 2n), 2n);
    let _x2 = _at_2(__SplVar4, 1n);
    let _y2 = _at_2(__SplVar4, 2n);
    let _m = _solidus_2(1n, _sqrt_1(3n));
    let _k = 3n;
    _toDo_3(
      _hyphenMinus_2(_y1, _k),
      _plusSign_2(_y2, _k),
      sl.annotateFunction(function (_r) {
        /* Statements */
        let _rOffset = _floor_1(_solidus_2(_r, 2n));
        return _toDo_3(
          _hyphenMinus_2(_hyphenMinus_2(_x1, _rOffset), _k),
          _plusSign_2(_hyphenMinus_2(_x2, _rOffset), _k),
          sl.annotateFunction(function (_q) {
            /* Statements */
            let _s = _hyphenMinus_2(_hyphenMinus_2(0n, _q), _r);
            let _c = _asterisk_2(
              _fromHexagonalCoordinates_1([_q, _r, _s]),
              0.5,
            );
            let _h = _regularPolygon_4(6n, _c, 0.5, _pi_1(0.5));
            return _ifTrue_2(
              _anySatisfy_2(
                _vertexCoordinates_1(_h),
                sl.annotateFunction(function (_each) {
                  /* Statements */
                  return _containsPoint_2(_p, _each);
                }, ["each"]),
              ),
              sl.annotateFunction(function () {
                /* Statements */
                return _addInPlace_2(_answer, _h);
              }, []),
            );
          }, ["q"]),
        );
      }, ["r"]),
    );
    return _answer;
  }, ["self"]),
], [
  ["rectangularHexagonalGrid"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZgoJCS5SZWN0YW5nbGUKCQkuUG9seWdvbgoJCS52ZXJ0ZXhDb29yZGluYXRlcwoJCS5wb2x5Z29uYWxIZXhhZ29uYWxHcmlkCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _polygonalHexagonalGrid_1(
      _vertexCoordinates_1(_Polygon_1(_Rectangle_1(_self))),
    );
  }, ["self"]),
], [
  ["roundedHexagonalCoordinates"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc1ZlY3Rvci5pZiB7CgkJCWxldCBbcSwgciwgc10gPSBzZWxmOwoJCQlsZXQgcVIgPSBxLnJvdW5kOwoJCQlsZXQgclIgPSByLnJvdW5kOwoJCQlsZXQgc1IgPSBzLnJvdW5kOwoJCQlsZXQgcUQgPSAocVIgLSBxKS5hYnM7CgkJCWxldCByRCA9IChyUiAtIHIpLmFiczsKCQkJbGV0IHNEID0gKHNSIC0gcykuYWJzOwoJCQkocUQgPiByRCAmIHsgcUQgPiBzRCB9KS5pZiB7CgkJCQlxRCA6PSAwIC0gckQgLSBzRAoJCQl9IHsKCQkJCShyRCA+IHNEKS5pZiB7CgkJCQkJckQgOj0gMCAtIHFEIC0gc0QKCQkJCX0gewoJCQkJCXNEIDo9IDAgLSBxRCAtIHJECgkJCQl9CgkJCX07CgkJCVtxUiByUiBzUl0KCQl9IHsKCQkJc2VsZi5jb2xsZWN0KHJvdW5kZWRIZXhhZ29uYWxDb29yZGluYXRlcy8xKQoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isVector_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        let __SplVar5 = _assertIsOfSize_2(_self, 3n);
        let _q = _at_2(__SplVar5, 1n);
        let _r = _at_2(__SplVar5, 2n);
        let _s = _at_2(__SplVar5, 3n);
        let _qR = _round_1(_q);
        let _rR = _round_1(_r);
        let _sR = _round_1(_s);
        let _qD = _abs_1(_hyphenMinus_2(_qR, _q));
        let _rD = _abs_1(_hyphenMinus_2(_rR, _r));
        let _sD = _abs_1(_hyphenMinus_2(_sR, _s));
        _if_3(
          _ampersand_2(
            _greaterThanSign_2(_qD, _rD),
            sl.annotateFunction(function () {
              /* Statements */
              return _greaterThanSign_2(_qD, _sD);
            }, []),
          ),
          sl.annotateFunction(function () {
            /* Statements */
            return _qD = _hyphenMinus_2(_hyphenMinus_2(0n, _rD), _sD);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _if_3(
              _greaterThanSign_2(_rD, _sD),
              sl.annotateFunction(function () {
                /* Statements */
                return _rD = _hyphenMinus_2(_hyphenMinus_2(0n, _qD), _sD);
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                return _sD = _hyphenMinus_2(_hyphenMinus_2(0n, _qD), _rD);
              }, []),
            );
          }, []),
        );
        return [_qR, _rR, _sR];
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _collect_2(_self, _roundedHexagonalCoordinates_1);
      }, []),
    );
  }, ["self"]),
], [
  ["toHexagonalCoordinates"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5hdFZlY3Rvck9yRWxlbWVudHdpc2UgeyA6diB8CgkJCWxldCBbeCwgeV0gPSB2OwoJCQlsZXQgbSA9IDMuc3FydDsKCQkJbGV0IHEgPSAobSAvIDMgKiB4KSAtICgxIC8gMyAqIHkpOwoJCQlsZXQgciA9IDIgLyAzICogeTsKCQkJbGV0IHMgPSAwIC0gcSAtIHI7CgkJCVtxLCByLCBzXQoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _atVectorOrElementwise_2(
      _self,
      sl.annotateFunction(function (_v) {
        /* Statements */
        let __SplVar6 = _assertIsOfSize_2(_v, 2n);
        let _x = _at_2(__SplVar6, 1n);
        let _y = _at_2(__SplVar6, 2n);
        let _m = _sqrt_1(3n);
        let _q = _hyphenMinus_2(
          _asterisk_2(_solidus_2(_m, 3n), _x),
          _asterisk_2(_solidus_2(1n, 3n), _y),
        );
        let _r = _asterisk_2(_solidus_2(2n, 3n), _y);
        let _s = _hyphenMinus_2(_hyphenMinus_2(0n, _q), _r);
        return [_q, _r, _s];
      }, ["v"]),
    );
  }, ["self"]),
]]);
