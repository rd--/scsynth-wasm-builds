/*  Requires: LibraryItem  */

_declareType_6(
  "Line",
  false,
  "Line",
  ["@Object", "@Store", "@Equal", "@Geometry"],
  ["vertexCoordinates"],
  "List",
);
_declareMethodList_3(["Line"], "Line", [[
  ["arcLength"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGFuc3dlciA9IDA7CgkJc2VsZi52ZXJ0ZXhDb29yZGluYXRlcy5hZGphY2VudFBhaXJzRG8geyA6dSA6diB8CgkJCWFuc3dlciA6PSBhbnN3ZXIgKyB1LmV1Y2xpZGVhbkRpc3RhbmNlKHYpCgkJfTsKCQlhbnN3ZXIKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _answer = 0n;
    _adjacentPairsDo_2(
      _vertexCoordinates_1(_self),
      sl.annotateFunction(function (_u, _v) {
        /* Statements */
        return _answer = _plusSign_2(_answer, _euclideanDistance_2(_u, _v));
      }, ["u", "v"]),
    );
    return _answer;
  }, ["self"]),
], [
  ["at"],
  ["self", "index"],
  "eyA6c2VsZiA6aW5kZXggfAoJCXNlbGYudmVydGV4Q29vcmRpbmF0ZXNbaW5kZXhdCgl9",
  sl.annotateFunction(function (_self, _index) {
    /* Statements */
    return _at_2(_vertexCoordinates_1(_self), _index);
  }, ["self", "index"]),
], [
  ["boundingBox"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi52ZXJ0ZXhDb29yZGluYXRlcy5jb29yZGluYXRlQm91bmRpbmdCb3gKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _coordinateBoundingBox_1(_vertexCoordinates_1(_self));
  }, ["self"]),
], [
  ["collect"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCUxpbmUoCgkJCXNlbGYudmVydGV4Q29vcmRpbmF0ZXMuY29sbGVjdChhRnVuY3Rpb24vMSkKCQkpCgl9",
  sl.annotateFunction(function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    ); /* Statements */
    return _Line_1(_collect_2(_vertexCoordinates_1(_self), _aFunction_1));
  }, ["self", "aFunction/1"]),
], [
  ["dimension"],
  ["self"],
  "eyA6c2VsZiB8CgkJMQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return 1n;
  }, ["self"]),
], [
  ["edgeCount"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi52ZXJ0ZXhDb3VudCAtIDEKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _hyphenMinus_2(_vertexCount_1(_self), 1n);
  }, ["self"]),
], [
  ["edgeList"],
  ["self"],
  "eyA6c2VsZiB8CgkJMS50byhzZWxmLnZlcnRleENvdW50IC0gMSkuY29sbGVjdCB7IDppIHwKCQkJW2ksIGkgKyAxXQoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _collect_2(
      _to_2(1n, _hyphenMinus_2(_vertexCount_1(_self), 1n)),
      sl.annotateFunction(function (_i) {
        /* Statements */
        return [_i, _plusSign_2(_i, 1n)];
      }, ["i"]),
    );
  }, ["self"]),
], [
  ["embeddingDimension"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi52ZXJ0ZXhDb29yZGluYXRlcy5hbnlPbmUuc2l6ZQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _size_1(_anyOne_1(_vertexCoordinates_1(_self)));
  }, ["self"]),
], [
  ["lineEquation"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IFthLCBiXSA9IHNlbGYudmVydGV4Q29vcmRpbmF0ZXM7CgkJYS5saW5lRXF1YXRpb24oYikKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let __SplVar1 = _assertIsOfSize_2(_vertexCoordinates_1(_self), 2n);
    let _a = _at_2(__SplVar1, 1n);
    let _b = _at_2(__SplVar1, 2n);
    return _lineEquation_2(_a, _b);
  }, ["self"]),
], [
  ["lineIndices"],
  ["self"],
  "eyA6c2VsZiB8CgkJW3NlbGYudmVydGV4TGlzdF0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return [_vertexList_1(_self)];
  }, ["self"]),
], [
  ["midpoint"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHAgPSBzZWxmLnZlcnRleENvb3JkaW5hdGVzOwoJCWxldCBsID0gc2VsZi5hcmNMZW5ndGg7CgkJbGV0IGggPSBsIC8gMjsKCQlsZXQgaSA9IDE7CgkJbGV0IGMxID0gMDsKCQlsZXQgYzIgPSBjMTsKCQlsZXQgXyA9IHsKCQkJYzIgPCBoCgkJfS53aGlsZVRydWUgewoJCQljMSA6PSBjMjsKCQkJYzIgOj0gYzEgKyBwW2ldLmV1Y2xpZGVhbkRpc3RhbmNlKHBbaSArIDFdKTsKCQkJaSA6PSBpICsgMQoJCX07CgkJbGV0IGQgPSBoIC0gYzE7CgkJbGV0IHYgPSBwW2ldIC0gcFtpIC0gMV07CgkJcFtpIC0gMV0gKyAodi5ub3JtYWxpemUgKiBkKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _p = _vertexCoordinates_1(_self);
    let _l = _arcLength_1(_self);
    let _h = _solidus_2(_l, 2n);
    let _i = 1n;
    let _c1 = 0n;
    let _c2 = _c1;
    let __SplUnused12 = _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _lessThanSign_2(_c2, _h);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        _c1 = _c2;
        _c2 = _plusSign_2(
          _c1,
          _euclideanDistance_2(_at_2(_p, _i), _at_2(_p, _plusSign_2(_i, 1n))),
        );
        return _i = _plusSign_2(_i, 1n);
      }, []),
    );
    let _d = _hyphenMinus_2(_h, _c1);
    let _v = _hyphenMinus_2(_at_2(_p, _i), _at_2(_p, _hyphenMinus_2(_i, 1n)));
    return _plusSign_2(
      _at_2(_p, _hyphenMinus_2(_i, 1n)),
      _asterisk_2(_normalize_1(_v), _d),
    );
  }, ["self"]),
], [
  ["project"],
  ["self", "projection"],
  "eyA6c2VsZiA6cHJvamVjdGlvbiB8CgkJTGluZSgKCQkJc2VsZi52ZXJ0ZXhDb29yZGluYXRlcy5jb2xsZWN0KHByb2plY3Rpb24udW5hcnlGdW5jdGlvbikKCQkpCgl9",
  sl.annotateFunction(function (_self, _projection) {
    /* Statements */
    return _Line_1(
      _collect_2(_vertexCoordinates_1(_self), _unaryFunction_1(_projection)),
    );
  }, ["self", "projection"]),
], [
  ["svgFragment"],
  ["self", "options"],
  "eyA6c2VsZiA6b3B0aW9ucyB8CgkJKHNlbGYudmVydGV4Q291bnQgPSAyKS5pZiB7CgkJCWxldCBbcDEsIHAyXSA9IHNlbGYudmVydGV4Q29vcmRpbmF0ZXM7CgkJCShwMSA9IHAyKS5pZiB7CgkJCQknJwoJCQl9IHsKCQkJCWxldCBwcmVjaXNpb24gPSBvcHRpb25zWydwcmVjaXNpb24nXTsKCQkJCWxldCBbeDEsIHkxXSA9IHAxOwoJCQkJbGV0IFt4MiwgeTJdID0gcDI7CgkJCQknPGxpbmUgeDE9IiUiIHkxPSIlIiB4Mj0iJSIgeTI9IiUiIC8+Jy5mb3JtYXQoCgkJCQkJWwoJCQkJCQl4MS5kZWNpbWFsU3RyaW5nVG9TY2FsZShwcmVjaXNpb24pLAoJCQkJCQl5MS5kZWNpbWFsU3RyaW5nVG9TY2FsZShwcmVjaXNpb24pLAoJCQkJCQl4Mi5kZWNpbWFsU3RyaW5nVG9TY2FsZShwcmVjaXNpb24pLAoJCQkJCQl5Mi5kZWNpbWFsU3RyaW5nVG9TY2FsZShwcmVjaXNpb24pCgkJCQkJXQoJCQkJKQoJCQl9CgkJfSB7CgkJCSc8cG9seWxpbmUgcG9pbnRzPSIlIiAvPicuZm9ybWF0KAoJCQkJWwoJCQkJCXNlbGYudmVydGV4Q29vcmRpbmF0ZXMuYXNTdmdQb2ludExpc3Qob3B0aW9ucykKCQkJCV0KCQkJKQoJCX0KCX0=",
  sl.annotateFunction(function (_self, _options) {
    /* Statements */
    return _if_3(
      _equalsSign_2(_vertexCount_1(_self), 2n),
      sl.annotateFunction(function () {
        /* Statements */
        let __SplVar2 = _assertIsOfSize_2(_vertexCoordinates_1(_self), 2n);
        let _p1 = _at_2(__SplVar2, 1n);
        let _p2 = _at_2(__SplVar2, 2n);
        return _if_3(
          _equalsSign_2(_p1, _p2),
          sl.annotateFunction(function () {
            /* Statements */
            return "";
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            let _precision = _at_2(_options, "precision");
            let __SplVar3 = _assertIsOfSize_2(_p1, 2n);
            let _x1 = _at_2(__SplVar3, 1n);
            let _y1 = _at_2(__SplVar3, 2n);
            let __SplVar4 = _assertIsOfSize_2(_p2, 2n);
            let _x2 = _at_2(__SplVar4, 1n);
            let _y2 = _at_2(__SplVar4, 2n);
            return _format_2('<line x1="%" y1="%" x2="%" y2="%" />', [
              _decimalStringToScale_2(_x1, _precision),
              _decimalStringToScale_2(_y1, _precision),
              _decimalStringToScale_2(_x2, _precision),
              _decimalStringToScale_2(_y2, _precision),
            ]);
          }, []),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _format_2('<polyline points="%" />', [
          _asSvgPointList_2(_vertexCoordinates_1(_self), _options),
        ]);
      }, []),
    );
  }, ["self", "options"]),
], [
  ["vertexCount"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi52ZXJ0ZXhDb29yZGluYXRlcy5zaXplCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _size_1(_vertexCoordinates_1(_self));
  }, ["self"]),
], [
  ["vertexList"],
  ["self"],
  "eyA6c2VsZiB8CgkJWzEgLi4gc2VsZi52ZXJ0ZXhDb29yZGluYXRlcy5zaXplXQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _listRange_2(1n, _size_1(_vertexCoordinates_1(_self)));
  }, ["self"]),
]]);
_declareMethodList_3(["List"], "Line", [[
  ["Line"],
  ["self"],
  "eyA6c2VsZiB8CgkJKHNlbGYucmFuayA+IDIpLmlmIHsKCQkJc2VsZi5jb2xsZWN0KExpbmUvMSkKCQl9IHsKCQkJdW5jaGVja2VkTGluZShzZWxmKQoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _greaterThanSign_2(_rank_1(_self), 2n),
      sl.annotateFunction(function () {
        /* Statements */
        return _collect_2(_self, _Line_1);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _uncheckedLine_1(_self);
      }, []),
    );
  }, ["self"]),
], [
  ["closedLine"],
  ["self"],
  "eyA6c2VsZiB8CgkJTGluZShzZWxmICsrIFtzZWxmLmZpcnN0XSkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _Line_1(_plusSignPlusSign_2(_self, [_first_1(_self)]));
  }, ["self"]),
]]);
_declareMethodList_3(["List", "ListView"], "Line", [[
  ["bresenhamLineAlgorithm"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IFt4MSwgeTFdID0gc2VsZlsxXTsKCQlsZXQgW3gyLCB5Ml0gPSBzZWxmWzJdOwoJCWxldCBkeCA9ICh4MiAtIHgxKS5hYnM7CgkJbGV0IHN4ID0gKHgxIDwgeDIpLmlmIHsgMSB9IHsgLTEgfTsKCQlsZXQgZHkgPSAoeTIgLSB5MSkuYWJzLi07CgkJbGV0IHN5ID0gKHkxIDwgeTIpLmlmIHsgMSB9IHsgLTEgfTsKCQlsZXQgZSA9IGR4ICsgZHk7CgkJbGV0IGFuc3dlciA9IFtdOwoJCXsKCQkJYW5zd2VyLmFkZCEoW3gxLCB5MV0pOwoJCQkoKHgxID0geDIpICYgeyB5MSA9IHkyIH0pLmlmIHsKCQkJCWZhbHNlCgkJCX0gewoJCQkJbGV0IGUyID0gMiAqIGU7CgkJCQkoZTIgPj0gZHkpLmlmVHJ1ZSB7CgkJCQkJZSA6PSBlICsgZHk7CgkJCQkJeDEgOj0geDEgKyBzeAoJCQkJfTsKCQkJCShlMiA8PSBkeCkuaWZUcnVlIHsKCQkJCQllIDo9IGUgKyBkeDsKCQkJCQl5MSA6PSB5MSArIHN5CgkJCQl9OwoJCQkJdHJ1ZQoJCQl9CgkJfS53aGlsZVRydWU7CgkJYW5zd2VyCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let __SplVar5 = _assertIsOfSize_2(_at_2(_self, 1n), 2n);
    let _x1 = _at_2(__SplVar5, 1n);
    let _y1 = _at_2(__SplVar5, 2n);
    let __SplVar6 = _assertIsOfSize_2(_at_2(_self, 2n), 2n);
    let _x2 = _at_2(__SplVar6, 1n);
    let _y2 = _at_2(__SplVar6, 2n);
    let _dx = _abs_1(_hyphenMinus_2(_x2, _x1));
    let _sx = _if_3(
      _lessThanSign_2(_x1, _x2),
      sl.annotateFunction(function () {
        /* Statements */
        return 1n;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return -1n;
      }, []),
    );
    let _dy = _hyphenMinus_1(_abs_1(_hyphenMinus_2(_y2, _y1)));
    let _sy = _if_3(
      _lessThanSign_2(_y1, _y2),
      sl.annotateFunction(function () {
        /* Statements */
        return 1n;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return -1n;
      }, []),
    );
    let _e = _plusSign_2(_dx, _dy);
    let _answer = [];
    _whileTrue_1(sl.annotateFunction(function () {
      /* Statements */
      _addInPlace_2(_answer, [_x1, _y1]);
      return _if_3(
        _ampersand_2(
          _equalsSign_2(_x1, _x2),
          sl.annotateFunction(function () {
            /* Statements */
            return _equalsSign_2(_y1, _y2);
          }, []),
        ),
        sl.annotateFunction(function () {
          /* Statements */
          return false;
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          let _e2 = _asterisk_2(2n, _e);
          _ifTrue_2(
            _greaterThanSignEqualsSign_2(_e2, _dy),
            sl.annotateFunction(function () {
              /* Statements */
              _e = _plusSign_2(_e, _dy);
              return _x1 = _plusSign_2(_x1, _sx);
            }, []),
          );
          _ifTrue_2(
            _lessThanSignEqualsSign_2(_e2, _dx),
            sl.annotateFunction(function () {
              /* Statements */
              _e = _plusSign_2(_e, _dx);
              return _y1 = _plusSign_2(_y1, _sy);
            }, []),
          );
          return true;
        }, []),
      );
    }, []));
    return _answer;
  }, ["self"]),
], [
  ["ramerDouglasPeuckerAlgorithm"],
  ["self", "epsilon"],
  "eyA6c2VsZiA6ZXBzaWxvbiB8CgkJbGV0IGRNYXggPSAwOwoJCWxldCBpbmRleCA9IDA7CgkJbGV0IGVuZCA9IHNlbGYuc2l6ZTsKCQlsZXQgYW5zd2VyID0gW107CgkJMi50b0RvKGVuZCAtIDEpIHsgOmkgfAoJCQlsZXQgZCA9IFtzZWxmWzFdLCBzZWxmW2VuZF1dLnBvaW50TGluZURpc3RhbmNlKHNlbGZbaV0pOwoJCQkoZCA+IGRNYXgpLmlmVHJ1ZSB7CgkJCQlpbmRleCA6PSBpOwoJCQkJZE1heCA6PSBkCgkJCX0KCQl9OwoJCShkTWF4ID4gZXBzaWxvbikuaWYgewoJCQlsZXQgcCA9IHJhbWVyRG91Z2xhc1BldWNrZXJBbGdvcml0aG0oTGlzdFZpZXcoc2VsZiwgMSwgaW5kZXgsIDEpLCBlcHNpbG9uKTsKCQkJbGV0IHEgPSByYW1lckRvdWdsYXNQZXVja2VyQWxnb3JpdGhtKExpc3RWaWV3KHNlbGYsIGluZGV4LCBlbmQsIDEpLCBlcHNpbG9uKTsKCQkJYW5zd2VyLmFkZEFsbCEoTGlzdFZpZXcocCwgMSwgcC5zaXplIC0gMSwgMSkpOwoJCQlhbnN3ZXIuYWRkQWxsIShxKQoJCX0gewoJCQlhbnN3ZXIuYWRkIShzZWxmWzFdKTsKCQkJYW5zd2VyLmFkZCEoc2VsZltlbmRdKQoJCX07CgkJYW5zd2VyCgl9",
  sl.annotateFunction(function (_self, _epsilon) {
    /* Statements */
    let _dMax = 0n;
    let _index = 0n;
    let _end = _size_1(_self);
    let _answer = [];
    _toDo_3(
      2n,
      _hyphenMinus_2(_end, 1n),
      sl.annotateFunction(function (_i) {
        /* Statements */
        let _d = _pointLineDistance_2(
          [_at_2(_self, 1n), _at_2(_self, _end)],
          _at_2(_self, _i),
        );
        return _ifTrue_2(
          _greaterThanSign_2(_d, _dMax),
          sl.annotateFunction(function () {
            /* Statements */
            _index = _i;
            return _dMax = _d;
          }, []),
        );
      }, ["i"]),
    );
    _if_3(
      _greaterThanSign_2(_dMax, _epsilon),
      sl.annotateFunction(function () {
        /* Statements */
        let _p = _ramerDouglasPeuckerAlgorithm_2(
          _ListView_4(_self, 1n, _index, 1n),
          _epsilon,
        );
        let _q = _ramerDouglasPeuckerAlgorithm_2(
          _ListView_4(_self, _index, _end, 1n),
          _epsilon,
        );
        _addAllInPlace_2(
          _answer,
          _ListView_4(_p, 1n, _hyphenMinus_2(_size_1(_p), 1n), 1n),
        );
        return _addAllInPlace_2(_answer, _q);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        _addInPlace_2(_answer, _at_2(_self, 1n));
        return _addInPlace_2(_answer, _at_2(_self, _end));
      }, []),
    );
    return _answer;
  }, ["self", "epsilon"]),
], [
  ["xiaolinWuLineAlgorithm"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IFt4MCwgeTBdID0gc2VsZlsxXTsKCQlsZXQgW3gxLCB5MV0gPSBzZWxmWzJdOwoJCWxldCBpc1N0ZWVwID0gYWJzKHkxIC0geTApID4gYWJzKHgxIC0geDApOwoJCWxldCBhbnN3ZXIgPSBbXTsKCQlpc1N0ZWVwLmlmIHsKCQkJW3kwIHgwOyB5MSB4MV0ueGlhb2xpbld1TGluZUFsZ29yaXRobQoJCX0gewoJCQkoeDAgPiB4MSkuaWYgewoJCQkJW3gxIHkxOyB4MCB5MF0ueGlhb2xpbld1TGluZUFsZ29yaXRobQoJCQl9IHsKCQkJCWxldCBkeCA9IHgxIC0geDA7CgkJCQlsZXQgZHkgPSB5MSAtIHkwOwoJCQkJbGV0IGdyYWRpZW50ID0gZHkgLyBkeDsKCQkJCWxldCB4RW5kMCA9IHgwLnJvdW5kOwoJCQkJbGV0IHlFbmQwID0geTAgKyAoZ3JhZGllbnQgKiAoeEVuZDAgLSB4MCkpOwoJCQkJbGV0IHhHYXAwID0gMSAtICh4MCArIDAuNSkuZnJhY3Rpb25hbFBhcnQ7CgkJCQlsZXQgeFBpeGVsMCA9IHhFbmQwOwoJCQkJbGV0IHlQaXhlbDAgPSB5RW5kMC5pbnRlZ2VyUGFydDsKCQkJCWxldCBpbnRlclkgPSB5RW5kMCArIGdyYWRpZW50OwoJCQkJbGV0IHhFbmQxID0geDEucm91bmQ7CgkJCQlsZXQgeUVuZDEgPSB5MSArIChncmFkaWVudCAqICh4RW5kMSAtIHgxKSk7CgkJCQlsZXQgeEdhcDEgPSAoeDEgKyAwLjUpLmZyYWN0aW9uYWxQYXJ0OwoJCQkJbGV0IHhQaXhlbDEgPSB4RW5kMTsKCQkJCWxldCB5UGl4ZWwxID0geUVuZDEuaW50ZWdlclBhcnQ7CgkJCQlpc1N0ZWVwLmlmIHsKCQkJCQlhbnN3ZXIuYWRkIShbeVBpeGVsMCwgeFBpeGVsMCwgKDEgLSB5RW5kMC5mcmFjdGlvbmFsUGFydCkgKiB4R2FwMF0pOwoJCQkJCWFuc3dlci5hZGQhKFt5UGl4ZWwwICsgMSwgeFBpeGVsMCwgZnJhY3Rpb25hbFBhcnQoeUVuZDApICogeEdhcDBdKQoJCQkJfSB7CgkJCQkJYW5zd2VyLmFkZCEoW3hQaXhlbDAsIHlQaXhlbDAsICgxIC0gZnJhY3Rpb25hbFBhcnQoeUVuZDApKSAqIHhHYXAwXSk7CgkJCQkJYW5zd2VyLmFkZCEoW3hQaXhlbDAsIHlQaXhlbDAgKyAxLCBmcmFjdGlvbmFsUGFydCh5RW5kMCkgKiB4R2FwMF0pCgkJCQl9OwoJCQkJKHhQaXhlbDAgKyAxKS50b0RvKHhQaXhlbDEgLSAxKSB7IDp4IHwKCQkJCQlpc1N0ZWVwLmlmIHsKCQkJCQkJYW5zd2VyLmFkZCEoW2ludGVnZXJQYXJ0KGludGVyWSksIHgsIDEgLSBmcmFjdGlvbmFsUGFydChpbnRlclkpXSk7CgkJCQkJCWFuc3dlci5hZGQhKFtpbnRlZ2VyUGFydChpbnRlclkpICsgMSwgeCwgZnJhY3Rpb25hbFBhcnQoaW50ZXJZKV0pCgkJCQkJfSB7CgkJCQkJCWFuc3dlci5hZGQhKFt4LCBpbnRlZ2VyUGFydChpbnRlclkpLCAxIC0gZnJhY3Rpb25hbFBhcnQoaW50ZXJZKV0pOwoJCQkJCQlhbnN3ZXIuYWRkIShbeCwgaW50ZWdlclBhcnQoaW50ZXJZKSArIDEsIGZyYWN0aW9uYWxQYXJ0KGludGVyWSldKQoJCQkJCX07CgkJCQkJaW50ZXJZIDo9IGludGVyWSArIGdyYWRpZW50CgkJCQl9OwoJCQkJaXNTdGVlcC5pZiB7CgkJCQkJYW5zd2VyLmFkZCEoW3lQaXhlbDEsIHhQaXhlbDEsICgxIC0gZnJhY3Rpb25hbFBhcnQoeUVuZDEpKSAqIHhHYXAxXSk7CgkJCQkJYW5zd2VyLmFkZCEoW3lQaXhlbDEgKyAxLCB4UGl4ZWwxLCBmcmFjdGlvbmFsUGFydCh5RW5kMSkgKiB4R2FwMV0pCgkJCQl9IHsKCQkJCQlhbnN3ZXIuYWRkIShbeFBpeGVsMSwgeVBpeGVsMSwgKDEgLSBmcmFjdGlvbmFsUGFydCh5RW5kMSkpICogeEdhcDFdKTsKCQkJCQlhbnN3ZXIuYWRkIShbeFBpeGVsMSwgeVBpeGVsMSArIDEsIGZyYWN0aW9uYWxQYXJ0KHlFbmQxKSAqIHhHYXAxXSkKCQkJCX0KCQkJfQoJCX07CgkJYW5zd2VyCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let __SplVar7 = _assertIsOfSize_2(_at_2(_self, 1n), 2n);
    let _x0 = _at_2(__SplVar7, 1n);
    let _y0 = _at_2(__SplVar7, 2n);
    let __SplVar8 = _assertIsOfSize_2(_at_2(_self, 2n), 2n);
    let _x1 = _at_2(__SplVar8, 1n);
    let _y1 = _at_2(__SplVar8, 2n);
    let _isSteep = _greaterThanSign_2(
      _abs_1(_hyphenMinus_2(_y1, _y0)),
      _abs_1(_hyphenMinus_2(_x1, _x0)),
    );
    let _answer = [];
    _if_3(
      _isSteep,
      sl.annotateFunction(function () {
        /* Statements */
        return _xiaolinWuLineAlgorithm_1([[_y0, _x0], [_y1, _x1]]);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _greaterThanSign_2(_x0, _x1),
          sl.annotateFunction(function () {
            /* Statements */
            return _xiaolinWuLineAlgorithm_1([[_x1, _y1], [_x0, _y0]]);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            let _dx = _hyphenMinus_2(_x1, _x0);
            let _dy = _hyphenMinus_2(_y1, _y0);
            let _gradient = _solidus_2(_dy, _dx);
            let _xEnd0 = _round_1(_x0);
            let _yEnd0 = _plusSign_2(
              _y0,
              _asterisk_2(_gradient, _hyphenMinus_2(_xEnd0, _x0)),
            );
            let _xGap0 = _hyphenMinus_2(
              1n,
              _fractionalPart_1(_plusSign_2(_x0, 0.5)),
            );
            let _xPixel0 = _xEnd0;
            let _yPixel0 = _integerPart_1(_yEnd0);
            let _interY = _plusSign_2(_yEnd0, _gradient);
            let _xEnd1 = _round_1(_x1);
            let _yEnd1 = _plusSign_2(
              _y1,
              _asterisk_2(_gradient, _hyphenMinus_2(_xEnd1, _x1)),
            );
            let _xGap1 = _fractionalPart_1(_plusSign_2(_x1, 0.5));
            let _xPixel1 = _xEnd1;
            let _yPixel1 = _integerPart_1(_yEnd1);
            _if_3(
              _isSteep,
              sl.annotateFunction(function () {
                /* Statements */
                _addInPlace_2(_answer, [
                  _yPixel0,
                  _xPixel0,
                  _asterisk_2(
                    _hyphenMinus_2(1n, _fractionalPart_1(_yEnd0)),
                    _xGap0,
                  ),
                ]);
                return _addInPlace_2(_answer, [
                  _plusSign_2(_yPixel0, 1n),
                  _xPixel0,
                  _asterisk_2(_fractionalPart_1(_yEnd0), _xGap0),
                ]);
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                _addInPlace_2(_answer, [
                  _xPixel0,
                  _yPixel0,
                  _asterisk_2(
                    _hyphenMinus_2(1n, _fractionalPart_1(_yEnd0)),
                    _xGap0,
                  ),
                ]);
                return _addInPlace_2(_answer, [
                  _xPixel0,
                  _plusSign_2(_yPixel0, 1n),
                  _asterisk_2(_fractionalPart_1(_yEnd0), _xGap0),
                ]);
              }, []),
            );
            _toDo_3(
              _plusSign_2(_xPixel0, 1n),
              _hyphenMinus_2(_xPixel1, 1n),
              sl.annotateFunction(function (_x) {
                /* Statements */
                _if_3(
                  _isSteep,
                  sl.annotateFunction(function () {
                    /* Statements */
                    _addInPlace_2(_answer, [
                      _integerPart_1(_interY),
                      _x,
                      _hyphenMinus_2(1n, _fractionalPart_1(_interY)),
                    ]);
                    return _addInPlace_2(_answer, [
                      _plusSign_2(_integerPart_1(_interY), 1n),
                      _x,
                      _fractionalPart_1(_interY),
                    ]);
                  }, []),
                  sl.annotateFunction(function () {
                    /* Statements */
                    _addInPlace_2(_answer, [
                      _x,
                      _integerPart_1(_interY),
                      _hyphenMinus_2(1n, _fractionalPart_1(_interY)),
                    ]);
                    return _addInPlace_2(_answer, [
                      _x,
                      _plusSign_2(_integerPart_1(_interY), 1n),
                      _fractionalPart_1(_interY),
                    ]);
                  }, []),
                );
                return _interY = _plusSign_2(_interY, _gradient);
              }, ["x"]),
            );
            return _if_3(
              _isSteep,
              sl.annotateFunction(function () {
                /* Statements */
                _addInPlace_2(_answer, [
                  _yPixel1,
                  _xPixel1,
                  _asterisk_2(
                    _hyphenMinus_2(1n, _fractionalPart_1(_yEnd1)),
                    _xGap1,
                  ),
                ]);
                return _addInPlace_2(_answer, [
                  _plusSign_2(_yPixel1, 1n),
                  _xPixel1,
                  _asterisk_2(_fractionalPart_1(_yEnd1), _xGap1),
                ]);
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                _addInPlace_2(_answer, [
                  _xPixel1,
                  _yPixel1,
                  _asterisk_2(
                    _hyphenMinus_2(1n, _fractionalPart_1(_yEnd1)),
                    _xGap1,
                  ),
                ]);
                return _addInPlace_2(_answer, [
                  _xPixel1,
                  _plusSign_2(_yPixel1, 1n),
                  _asterisk_2(_fractionalPart_1(_yEnd1), _xGap1),
                ]);
              }, []),
            );
          }, []),
        );
      }, []),
    );
    return _answer;
  }, ["self"]),
]]);
_declareMethodList_3(["Integer", "@SmallInteger"], "Line", [[
  ["spirangle"],
  ["n", "m", "center", "radii", "initialAngle"],
  "eyA6biA6bSA6Y2VudGVyIDpyYWRpaSA6aW5pdGlhbEFuZ2xlIHwKCQlsZXQgW3JhZGl1c0luY3JlbWVudCwgaW5pdGlhbFJhZGlhbF0gPSByYWRpaTsKCQlsZXQgdGhldGFJbmNyZW1lbnQgPSAxLjAucGkgLSAoKG4gLSAyLjApLnBpIC8gbik7CgkJbGV0IHIgPSBpbml0aWFsUmFkaWFsICogcmFkaXVzSW5jcmVtZW50OwoJCWxldCB0aGV0YSA9IGluaXRpYWxBbmdsZTsKCQlsZXQgdiA9IGNlbnRlciArIFtyLCB0aGV0YV0uZnJvbVBvbGFyQ29vcmRpbmF0ZXM7CgkJbGV0IHZlcnRleENvb3JkaW5hdGVzID0gW3ZdOwoJCShtICogbikudGltZXNSZXBlYXQgewoJCQlyIDo9IHIgKyByYWRpdXNJbmNyZW1lbnQ7CgkJCXRoZXRhIDo9ICh0aGV0YSArIHRoZXRhSW5jcmVtZW50KSAlIDIuMC5waTsKCQkJdiA6PSB2ICsgW3IsIHRoZXRhXS5mcm9tUG9sYXJDb29yZGluYXRlczsKCQkJdmVydGV4Q29vcmRpbmF0ZXMuYWRkISh2KQoJCX07CgkJTGluZSh2ZXJ0ZXhDb29yZGluYXRlcykKCX0=",
  sl.annotateFunction(function (_n, _m, _center, _radii, _initialAngle) {
    /* Statements */
    let __SplVar9 = _assertIsOfSize_2(_radii, 2n);
    let _radiusIncrement = _at_2(__SplVar9, 1n);
    let _initialRadial = _at_2(__SplVar9, 2n);
    let _thetaIncrement = _hyphenMinus_2(
      _pi_1(1.0),
      _solidus_2(_pi_1(_hyphenMinus_2(_n, 2.0)), _n),
    );
    let _r = _asterisk_2(_initialRadial, _radiusIncrement);
    let _theta = _initialAngle;
    let _v = _plusSign_2(_center, _fromPolarCoordinates_1([_r, _theta]));
    let _vertexCoordinates = [_v];
    _timesRepeat_2(
      _asterisk_2(_m, _n),
      sl.annotateFunction(function () {
        /* Statements */
        _r = _plusSign_2(_r, _radiusIncrement);
        _theta = _percentSign_2(
          _plusSign_2(_theta, _thetaIncrement),
          _pi_1(2.0),
        );
        _v = _plusSign_2(_v, _fromPolarCoordinates_1([_r, _theta]));
        return _addInPlace_2(_vertexCoordinates, _v);
      }, []),
    );
    return _Line_1(_vertexCoordinates);
  }, ["n", "m", "center", "radii", "initialAngle"]),
]]);
_declareMethodList_3(["Float", "@ImplicitFloat"], "Line", [[
  ["cohenSutherlandAlgorithm"],
  ["x0", "y0", "x1", "y1", "xMin", "yMin", "xMax", "yMax"],
  "eyA6eDAgRmxvYXQgOnkwIEZsb2F0IDp4MSBGbG9hdCA6eTEgRmxvYXQgOnhNaW4gRmxvYXQgOnlNaW4gRmxvYXQgOnhNYXggRmxvYXQgOnlNYXggRmxvYXQgfAoJCWxldCBpbnNpZGUgPSAyYjAwMDA7CgkJbGV0IGxlZnQgPSAyYjAwMDE7CgkJbGV0IHJpZ2h0ID0gMmIwMDEwOwoJCWxldCBib3R0b20gPSAyYjAxMDA7CgkJbGV0IHRvcCA9IDJiMTAwMDsKCQlsZXQgY29tcHV0ZU91dENvZGUgPSB7IDp4IDp5IHwKCQkJbGV0IGNvZGUgPSBpbnNpZGU7CgkJCSh4IDwgeE1pbikuaWYgewoJCQkJY29kZSA6PSBjb2RlLmJpdE9yKGxlZnQpCgkJCX0gewoJCQkJKHggPiB4TWF4KS5pZlRydWUgewoJCQkJCWNvZGUgOj0gY29kZS5iaXRPcihyaWdodCkKCQkJCX0KCQkJfTsKCQkJKHkgPCB5TWluKS5pZiB7CgkJCQljb2RlIDo9IGNvZGUuYml0T3IoYm90dG9tKQoJCQl9IHsKCQkJCSh5ID4geU1heCkuaWZUcnVlIHsKCQkJCQljb2RlIDo9IGNvZGUuYml0T3IodG9wKQoJCQkJfQoJCQl9OwoJCQljb2RlCgkJfTsKCQlsZXQgb3V0Q29kZTAgPSBjb21wdXRlT3V0Q29kZSh4MCwgeTApOwoJCWxldCBvdXRDb2RlMSA9IGNvbXB1dGVPdXRDb2RlKHgxLCB5MSk7CgkJbGV0IGFjY2VwdCA9IGZhbHNlOwoJCWxldCBjb21wbGV0ZWQgPSBmYWxzZTsKCQl7IGNvbXBsZXRlZCB9LndoaWxlRmFsc2UgewoJCQlvdXRDb2RlMC5iaXRPcihvdXRDb2RlMSkuaXNOb25aZXJvLm5vdC5pZiB7CgkJCQlhY2NlcHQgOj0gdHJ1ZTsKCQkJCWNvbXBsZXRlZCA6PSB0cnVlCgkJCX0gewoJCQkJb3V0Q29kZTAuYml0QW5kKG91dENvZGUxKS5pc05vblplcm8uaWYgewoJCQkJCWNvbXBsZXRlZCA6PSB0cnVlCgkJCQl9IHsKCQkJCQlsZXQgeCA9IG5pbDsKCQkJCQlsZXQgeSA9IG5pbDsKCQkJCQlsZXQgb3V0Q29kZU91dCA9IChvdXRDb2RlMSA+IG91dENvZGUwKS5pZiB7IG91dENvZGUxIH0geyBvdXRDb2RlMCB9OwoJCQkJCW91dENvZGVPdXQuYml0QW5kKHRvcCkuaXNOb25aZXJvLmlmIHsKCQkJCQkJeCA6PSB4MCArICgoeDEgLSB4MCkgKiAoeU1heCAtIHkwKSAvICh5MSAtIHkwKSk7CgkJCQkJCXkgOj0geU1heAoJCQkJCX0gewoJCQkJCQlvdXRDb2RlT3V0LmJpdEFuZChib3R0b20pLmlzTm9uWmVyby5pZiB7CgkJCQkJCQl4IDo9IHgwICsgKCh4MSAtIHgwKSAqICh5TWluIC0geTApIC8gKHkxIC0geTApKTsKCQkJCQkJCXkgOj0geU1pbgoJCQkJCQl9IHsKCQkJCQkJCW91dENvZGVPdXQuYml0QW5kKHJpZ2h0KS5pc05vblplcm8uaWYgewoJCQkJCQkJCXkgOj0geTAgKyAoKHkxIC0geTApICogKHhNYXggLSB4MCkgLyAoeDEgLSB4MCkpOwoJCQkJCQkJCXggOj0geE1heAoJCQkJCQkJfSB7CgkJCQkJCQkJb3V0Q29kZU91dC5iaXRBbmQobGVmdCkuaXNOb25aZXJvLmlmVHJ1ZSB7CgkJCQkJCQkJCXkgOj0geTAgKyAoKHkxIC0geTApICogKHhNaW4gLSB4MCkgLyAoeDEgLSB4MCkpOwoJCQkJCQkJCQl4IDo9IHhNaW4KCQkJCQkJCQl9CgkJCQkJCQl9CgkJCQkJCX0KCQkJCQl9OwoJCQkJCShvdXRDb2RlT3V0ID0gb3V0Q29kZTApLmlmIHsKCQkJCQkJeDAgOj0geDsKCQkJCQkJeTAgOj0geTsKCQkJCQkJb3V0Q29kZTAgOj0gY29tcHV0ZU91dENvZGUoeDAsIHkwKQoJCQkJCX0gewoJCQkJCQl4MSA6PSB4OwoJCQkJCQl5MSA6PSB5OwoJCQkJCQlvdXRDb2RlMSA6PSBjb21wdXRlT3V0Q29kZSh4MSwgeTEpCgkJCQkJfQoJCQkJfQoJCQl9CgkJfTsKCQlbYWNjZXB0LCB4MCwgeTAsIHgxLCB5MV0KCX0=",
  sl.annotateFunction(
    function (_x0, _y0, _x1, _y1, _xMin, _yMin, _xMax, _yMax) {
      /* Statements */
      _x0 = _Float_1(_x0);
      _y0 = _Float_1(_y0);
      _x1 = _Float_1(_x1);
      _y1 = _Float_1(_y1);
      _xMin = _Float_1(_xMin);
      _yMin = _Float_1(_yMin);
      _xMax = _Float_1(_xMax);
      _yMax = _Float_1(_yMax);
      let _inside = 0n;
      let _left = 1n;
      let _right = 2n;
      let _bottom = 4n;
      let _top = 8n;
      let _computeOutCode_2 = sl.annotateFunction(function (_x, _y) {
        /* Statements */
        let _code = _inside;
        _if_3(
          _lessThanSign_2(_x, _xMin),
          sl.annotateFunction(function () {
            /* Statements */
            return _code = _bitOr_2(_code, _left);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _ifTrue_2(
              _greaterThanSign_2(_x, _xMax),
              sl.annotateFunction(function () {
                /* Statements */
                return _code = _bitOr_2(_code, _right);
              }, []),
            );
          }, []),
        );
        _if_3(
          _lessThanSign_2(_y, _yMin),
          sl.annotateFunction(function () {
            /* Statements */
            return _code = _bitOr_2(_code, _bottom);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _ifTrue_2(
              _greaterThanSign_2(_y, _yMax),
              sl.annotateFunction(function () {
                /* Statements */
                return _code = _bitOr_2(_code, _top);
              }, []),
            );
          }, []),
        );
        return _code;
      }, ["x", "y"]);
      sl.splArityCheck(_computeOutCode_2, 2, "Initializer: _computeOutCode_2");
      let _outCode0 = _computeOutCode_2(_x0, _y0);
      let _outCode1 = _computeOutCode_2(_x1, _y1);
      let _accept = false;
      let _completed = false;
      _whileFalse_2(
        sl.annotateFunction(function () {
          /* Statements */
          return _completed;
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          return _if_3(
            _not_1(_isNonZero_1(_bitOr_2(_outCode0, _outCode1))),
            sl.annotateFunction(function () {
              /* Statements */
              _accept = true;
              return _completed = true;
            }, []),
            sl.annotateFunction(function () {
              /* Statements */
              return _if_3(
                _isNonZero_1(_bitAnd_2(_outCode0, _outCode1)),
                sl.annotateFunction(function () {
                  /* Statements */
                  return _completed = true;
                }, []),
                sl.annotateFunction(function () {
                  /* Statements */
                  let _x = null;
                  let _y = null;
                  let _outCodeOut = _if_3(
                    _greaterThanSign_2(_outCode1, _outCode0),
                    sl.annotateFunction(function () {
                      /* Statements */
                      return _outCode1;
                    }, []),
                    sl.annotateFunction(function () {
                      /* Statements */
                      return _outCode0;
                    }, []),
                  );
                  _if_3(
                    _isNonZero_1(_bitAnd_2(_outCodeOut, _top)),
                    sl.annotateFunction(function () {
                      /* Statements */
                      _x = _plusSign_2(
                        _x0,
                        _solidus_2(
                          _asterisk_2(
                            _hyphenMinus_2(_x1, _x0),
                            _hyphenMinus_2(_yMax, _y0),
                          ),
                          _hyphenMinus_2(_y1, _y0),
                        ),
                      );
                      return _y = _yMax;
                    }, []),
                    sl.annotateFunction(function () {
                      /* Statements */
                      return _if_3(
                        _isNonZero_1(_bitAnd_2(_outCodeOut, _bottom)),
                        sl.annotateFunction(function () {
                          /* Statements */
                          _x = _plusSign_2(
                            _x0,
                            _solidus_2(
                              _asterisk_2(
                                _hyphenMinus_2(_x1, _x0),
                                _hyphenMinus_2(_yMin, _y0),
                              ),
                              _hyphenMinus_2(_y1, _y0),
                            ),
                          );
                          return _y = _yMin;
                        }, []),
                        sl.annotateFunction(function () {
                          /* Statements */
                          return _if_3(
                            _isNonZero_1(_bitAnd_2(_outCodeOut, _right)),
                            sl.annotateFunction(function () {
                              /* Statements */
                              _y = _plusSign_2(
                                _y0,
                                _solidus_2(
                                  _asterisk_2(
                                    _hyphenMinus_2(_y1, _y0),
                                    _hyphenMinus_2(_xMax, _x0),
                                  ),
                                  _hyphenMinus_2(_x1, _x0),
                                ),
                              );
                              return _x = _xMax;
                            }, []),
                            sl.annotateFunction(function () {
                              /* Statements */
                              return _ifTrue_2(
                                _isNonZero_1(_bitAnd_2(_outCodeOut, _left)),
                                sl.annotateFunction(function () {
                                  /* Statements */
                                  _y = _plusSign_2(
                                    _y0,
                                    _solidus_2(
                                      _asterisk_2(
                                        _hyphenMinus_2(_y1, _y0),
                                        _hyphenMinus_2(_xMin, _x0),
                                      ),
                                      _hyphenMinus_2(_x1, _x0),
                                    ),
                                  );
                                  return _x = _xMin;
                                }, []),
                              );
                            }, []),
                          );
                        }, []),
                      );
                    }, []),
                  );
                  return _if_3(
                    _equalsSign_2(_outCodeOut, _outCode0),
                    sl.annotateFunction(function () {
                      /* Statements */
                      _x0 = _x;
                      _y0 = _y;
                      return _outCode0 = _computeOutCode_2(_x0, _y0);
                    }, []),
                    sl.annotateFunction(function () {
                      /* Statements */
                      _x1 = _x;
                      _y1 = _y;
                      return _outCode1 = _computeOutCode_2(_x1, _y1);
                    }, []),
                  );
                }, []),
              );
            }, []),
          );
        }, []),
      );
      return [_accept, _x0, _y0, _x1, _y1];
    },
    ["x0", "y0", "x1", "y1", "xMin", "yMin", "xMax", "yMax"],
  ),
]]);
_declareMethodList_3(["Line"], "Line", [[
  ["cohenSutherlandAlgorithm"],
  ["self", "aRectangle"],
  "eyA6c2VsZiA6YVJlY3RhbmdsZSB8CgkJbGV0IFthLCBiXSA9IHNlbGYudmVydGV4Q29vcmRpbmF0ZXM7CgkJbGV0IGMgPSBhUmVjdGFuZ2xlLmxvd2VyTGVmdDsKCQlsZXQgZCA9IGFSZWN0YW5nbGUudXBwZXJSaWdodDsKCQlsZXQgW2FjY2VwdCwgeDEsIHkxLCB4MiwgeTJdID0gY29oZW5TdXRoZXJsYW5kQWxnb3JpdGhtKGFbMV0sIGFbMl0sIGJbMV0sIGJbMl0sIGNbMV0sIGNbMl0sIGRbMV0sIGRbMl0pOwoJCWFjY2VwdC5pZiB7CgkJCUxpbmUoW3gxIHkxOyB4MiB5Ml0pCgkJfSB7CgkJCW5pbAoJCX0KCX0=",
  sl.annotateFunction(function (_self, _aRectangle) {
    /* Statements */
    let __SplVar10 = _assertIsOfSize_2(_vertexCoordinates_1(_self), 2n);
    let _a = _at_2(__SplVar10, 1n);
    let _b = _at_2(__SplVar10, 2n);
    let _c = _lowerLeft_1(_aRectangle);
    let _d = _upperRight_1(_aRectangle);
    let __SplVar11 = _assertIsOfSize_2(
      _cohenSutherlandAlgorithm_8(
        _at_2(_a, 1n),
        _at_2(_a, 2n),
        _at_2(_b, 1n),
        _at_2(_b, 2n),
        _at_2(_c, 1n),
        _at_2(_c, 2n),
        _at_2(_d, 1n),
        _at_2(_d, 2n),
      ),
      5n,
    );
    let _accept = _at_2(__SplVar11, 1n);
    let _x1 = _at_2(__SplVar11, 2n);
    let _y1 = _at_2(__SplVar11, 3n);
    let _x2 = _at_2(__SplVar11, 4n);
    let _y2 = _at_2(__SplVar11, 5n);
    return _if_3(
      _accept,
      sl.annotateFunction(function () {
        /* Statements */
        return _Line_1([[_x1, _y1], [_x2, _y2]]);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return null;
      }, []),
    );
  }, ["self", "aRectangle"]),
]]);
_declareMethodList_3(["System"], "Line", [[
  ["schareinKnotCatalogue"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5yZXF1aXJlTGlicmFyeUl0ZW0oCgkJCSdTY2hhcmVpbktub3RDYXRhbG9ndWUnCgkJKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _requireLibraryItem_2(_self, "SchareinKnotCatalogue");
  }, ["self"]),
], [
  ["schareinLinkCatalogue"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5yZXF1aXJlTGlicmFyeUl0ZW0oCgkJCSdTY2hhcmVpbkxpbmtDYXRhbG9ndWUnCgkJKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _requireLibraryItem_2(_self, "SchareinLinkCatalogue");
  }, ["self"]),
], [
  ["schareinMinimalKnotCatalogue"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5yZXF1aXJlTGlicmFyeUl0ZW0oCgkJCSdTY2hhcmVpbk1pbmltYWxLbm90Q2F0YWxvZ3VlJwoJCSkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _requireLibraryItem_2(_self, "SchareinMinimalKnotCatalogue");
  }, ["self"]),
], [
  ["schareinMinimalLinkCatalogue"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5yZXF1aXJlTGlicmFyeUl0ZW0oCgkJCSdTY2hhcmVpbk1pbmltYWxMaW5rQ2F0YWxvZ3VlJwoJCSkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _requireLibraryItem_2(_self, "SchareinMinimalLinkCatalogue");
  }, ["self"]),
]]);
_addLibraryItem_2(
  _system,
  _recordToLibraryItem_1(
    _Record_1([
      ["name", "SchareinKnotCatalogue"],
      ["category", "Geometry/Knot"],
      [
        "url",
        "https://rohandrape.net/sw/hsc3-data/data/geometry/scharein/SchareinKnotCatalogue.json",
      ],
      ["mimeType", "application/json"],
      ["parser", _identity_1],
    ]),
  ),
);
_addLibraryItem_2(
  _system,
  _recordToLibraryItem_1(
    _Record_1([
      ["name", "SchareinLinkCatalogue"],
      ["category", "Geometry/Knot"],
      [
        "url",
        "https://rohandrape.net/sw/hsc3-data/data/geometry/scharein/SchareinLinkCatalogue.json",
      ],
      ["mimeType", "application/json"],
      ["parser", _identity_1],
    ]),
  ),
);
_addLibraryItem_2(
  _system,
  _recordToLibraryItem_1(
    _Record_1([
      ["name", "SchareinMinimalKnotCatalogue"],
      ["category", "Geometry/Knot"],
      [
        "url",
        "https://rohandrape.net/sw/hsc3-data/data/geometry/scharein/SchareinMinimalKnotCatalogue.json",
      ],
      ["mimeType", "application/json"],
      ["parser", _identity_1],
    ]),
  ),
);
_addLibraryItem_2(
  _system,
  _recordToLibraryItem_1(
    _Record_1([
      ["name", "SchareinMinimalLinkCatalogue"],
      ["category", "Geometry/Knot"],
      [
        "url",
        "https://rohandrape.net/sw/hsc3-data/data/geometry/scharein/SchareinMinimalLinkCatalogue.json",
      ],
      ["mimeType", "application/json"],
      ["parser", _identity_1],
    ]),
  ),
);
