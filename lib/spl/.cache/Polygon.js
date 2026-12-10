_declareType_6(
  "Polygon",
  false,
  "Polygon",
  ["@Object", "@Store", "@Equal", "@Geometry"],
  ["vertexCoordinates"],
  "List",
);
_declareMethodList_3(["Polygon"], "Polygon", [[
  ["arcLength"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi52ZXJ0ZXhDb29yZGluYXRlcy5wb2x5Z29uQXJjTGVuZ3RoCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _polygonArcLength_1(_vertexCoordinates_1(_self));
  }, ["self"]),
], [
  ["area"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi52ZXJ0ZXhDb29yZGluYXRlcy5zaG9lbGFjZUZvcm11bGEuYWJzCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _abs_1(_shoelaceFormula_1(_vertexCoordinates_1(_self)));
  }, ["self"]),
], [
  ["at"],
  ["self", "index"],
  "eyA6c2VsZiA6aW5kZXggfAoJCWxldCBuID0gc2VsZi52ZXJ0ZXhDb3VudDsKCQkoaW5kZXggPSAobiArIDEpKS5pZiB7CgkJCXNlbGYudmVydGV4Q29vcmRpbmF0ZXNbMV0KCQl9IHsKCQkJc2VsZi52ZXJ0ZXhDb29yZGluYXRlc1tpbmRleF0KCQl9Cgl9",
  sl.annotateFunction(function (_self, _index) {
    /* Statements */
    let _n = _vertexCount_1(_self);
    return _if_3(
      _equalsSign_2(_index, _plusSign_2(_n, 1n)),
      sl.annotateFunction(function () {
        /* Statements */
        return _at_2(_vertexCoordinates_1(_self), 1n);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _at_2(_vertexCoordinates_1(_self), _index);
      }, []),
    );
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
  ["centroid"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi52ZXJ0ZXhDb29yZGluYXRlcy5wb2x5Z29uQ2VudHJvaWQKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _polygonCentroid_1(_vertexCoordinates_1(_self));
  }, ["self"]),
], [
  ["containsPoint"],
  ["self", "aPoint"],
  "eyA6c2VsZiA6YVBvaW50IHwKCQlzZWxmLnZlcnRleENvb3JkaW5hdGVzLmNyb3NzaW5nTnVtYmVyKGFQb2ludCkuaXNPZGQKCX0=",
  sl.annotateFunction(function (_self, _aPoint) {
    /* Statements */
    return _isOdd_1(_crossingNumber_2(_vertexCoordinates_1(_self), _aPoint));
  }, ["self", "aPoint"]),
], [
  ["derivedPolygon"],
  ["self", "r"],
  "eyA6c2VsZiA6ciB8CgkJc2VsZi52ZXJ0ZXhDb29yZGluYXRlcy5kZXJpdmVkUG9seWdvbihyKS5Qb2x5Z29uCgl9",
  sl.annotateFunction(function (_self, _r) {
    /* Statements */
    return _Polygon_1(_derivedPolygon_2(_vertexCoordinates_1(_self), _r));
  }, ["self", "r"]),
], [
  ["dimension"],
  ["self"],
  "eyA6c2VsZiB8CgkJMgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return 2n;
  }, ["self"]),
], [
  ["downsample"],
  ["self", "anInteger"],
  "eyA6c2VsZiA6YW5JbnRlZ2VyIHwKCQlsZXQgYyA9IHNlbGYudmVydGV4Q29vcmRpbmF0ZXM7CgkJKChjLnNpemUgLy8gYW5JbnRlZ2VyKSA8IDMpLmlmIHsKCQkJUG9pbnQoYy5wb2x5Z29uQ2VudHJvaWQpCgkJfSB7CgkJCVBvbHlnb24oCgkJCQljLmRvd25zYW1wbGUoYW5JbnRlZ2VyKQoJCQkpCgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _anInteger) {
    /* Statements */
    let _c = _vertexCoordinates_1(_self);
    return _if_3(
      _lessThanSign_2(_solidusSolidus_2(_size_1(_c), _anInteger), 3n),
      sl.annotateFunction(function () {
        /* Statements */
        return _Point_1(_polygonCentroid_1(_c));
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _Polygon_1(_downsample_2(_c, _anInteger));
      }, []),
    );
  }, ["self", "anInteger"]),
], [
  ["edgeCount"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi52ZXJ0ZXhDb3VudAoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _vertexCount_1(_self);
  }, ["self"]),
], [
  ["edgeList"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGsgPSBzZWxmLnZlcnRleENvdW50OwoJCWxldCBhbnN3ZXIgPSBbXTsKCQkxLnRvRG8oayAtIDEpIHsgOmkgfAoJCQlhbnN3ZXIuYWRkIShbaSwgaSArIDFdKQoJCX07CgkJYW5zd2VyLmFkZCEoWzEsIGtdKTsKCQlhbnN3ZXIKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _k = _vertexCount_1(_self);
    let _answer = [];
    _toDo_3(
      1n,
      _hyphenMinus_2(_k, 1n),
      sl.annotateFunction(function (_i) {
        /* Statements */
        return _addInPlace_2(_answer, [_i, _plusSign_2(_i, 1n)]);
      }, ["i"]),
    );
    _addInPlace_2(_answer, [1n, _k]);
    return _answer;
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
  ["exteriorAngles"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi52ZXJ0ZXhDb29yZGluYXRlcy5wb2x5Z29uRXh0ZXJpb3JBbmdsZXMKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _polygonExteriorAngles_1(_vertexCoordinates_1(_self));
  }, ["self"]),
], [
  ["faceCount"],
  ["self"],
  "eyA6c2VsZiB8CgkJMQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return 1n;
  }, ["self"]),
], [
  ["faceIndices"],
  ["self"],
  "eyA6c2VsZiB8CgkJW3NlbGYudmVydGV4TGlzdF0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return [_vertexList_1(_self)];
  }, ["self"]),
], [
  ["innerPolygons"],
  ["self"],
  "eyA6c2VsZiB8CgkJW10KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return [];
  }, ["self"]),
], [
  ["interiorAngles"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi52ZXJ0ZXhDb29yZGluYXRlcy5wb2x5Z29uSW50ZXJpb3JBbmdsZXMKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _polygonInteriorAngles_1(_vertexCoordinates_1(_self));
  }, ["self"]),
], [
  ["isConcave"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc0NvbnZleC5ub3QKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _not_1(_isConvex_1(_self));
  }, ["self"]),
], [
  ["isConvex"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pbnRlcmlvckFuZ2xlcy5hbGxTYXRpc2Z5IHsgOmVhY2ggfAoJCQllYWNoIDwgMS5waQoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _allSatisfy_2(
      _interiorAngles_1(_self),
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _lessThanSign_2(_each, _pi_1(1n));
      }, ["each"]),
    );
  }, ["self"]),
], [
  ["isSimple"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5leHRlcmlvckFuZ2xlcy5pc1ZlcnlDbG9zZSgyLnBpKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _isVeryClose_2(_exteriorAngles_1(_self), _pi_1(2n));
  }, ["self"]),
], [
  ["midpointPolygon"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi52ZXJ0ZXhDb29yZGluYXRlcy5taWRwb2ludFBvbHlnb24uUG9seWdvbgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _Polygon_1(_midpointPolygon_1(_vertexCoordinates_1(_self)));
  }, ["self"]),
], [
  ["midpointTriangles"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi52ZXJ0ZXhDb29yZGluYXRlcy5taWRwb2ludFRyaWFuZ2xlcy5jb2xsZWN0KFRyaWFuZ2xlLzEpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _collect_2(
      _midpointTriangles_1(_vertexCoordinates_1(_self)),
      _Triangle_1,
    );
  }, ["self"]),
], [
  ["outerPolygon"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _self;
  }, ["self"]),
], [
  ["project"],
  ["self", "projection"],
  "eyA6c2VsZiA6cHJvamVjdGlvbiB8CgkJUG9seWdvbigKCQkJc2VsZi52ZXJ0ZXhDb29yZGluYXRlcy5jb2xsZWN0KHByb2plY3Rpb24udW5hcnlGdW5jdGlvbikKCQkpCgl9",
  sl.annotateFunction(function (_self, _projection) {
    /* Statements */
    return _Polygon_1(
      _collect_2(_vertexCoordinates_1(_self), _unaryFunction_1(_projection)),
    );
  }, ["self", "projection"]),
], [
  ["rotate"],
  ["self", "theta", "center"],
  "eyA6c2VsZiA6dGhldGEgOmNlbnRlciB8CgkJbGV0IG1hdHJpeCA9IHRoZXRhLnJvdGF0aW9uTWF0cml4OwoJCXNlbGYudmVydGV4Q29vcmRpbmF0ZXMuY29sbGVjdCB7IDplYWNoIHwKCQkJbWF0cml4LmRvdChlYWNoIC0gY2VudGVyKSArIGNlbnRlcgoJCX0uUG9seWdvbgoJfQ==",
  sl.annotateFunction(function (_self, _theta, _center) {
    /* Statements */
    let _matrix = _rotationMatrix_1(_theta);
    return _Polygon_1(
      _collect_2(
        _vertexCoordinates_1(_self),
        sl.annotateFunction(function (_each) {
          /* Statements */
          return _plusSign_2(
            _dot_2(_matrix, _hyphenMinus_2(_each, _center)),
            _center,
          );
        }, ["each"]),
      ),
    );
  }, ["self", "theta", "center"]),
], [
  ["rotate"],
  ["self", "theta"],
  "eyA6c2VsZiA6dGhldGEgfAoJCXNlbGYucm90YXRlKHRoZXRhLCBzZWxmLmNlbnRyb2lkKQoJfQ==",
  sl.annotateFunction(function (_self, _theta) {
    /* Statements */
    return _rotate_3(_self, _theta, _centroid_1(_self));
  }, ["self", "theta"]),
], [
  ["scale"],
  ["self", "m"],
  "eyA6c2VsZiA6bSB8CgkJbGV0IGMgPSBzZWxmLmNlbnRyb2lkOwoJCXNlbGYudmVydGV4Q29vcmRpbmF0ZXMuY29sbGVjdCB7IDplYWNoIHwKCQkJKChlYWNoIC0gYykgKiBtKSArIGMKCQl9LlBvbHlnb24KCX0=",
  sl.annotateFunction(function (_self, _m) {
    /* Statements */
    let _c = _centroid_1(_self);
    return _Polygon_1(
      _collect_2(
        _vertexCoordinates_1(_self),
        sl.annotateFunction(function (_each) {
          /* Statements */
          return _plusSign_2(_asterisk_2(_hyphenMinus_2(_each, _c), _m), _c);
        }, ["each"]),
      ),
    );
  }, ["self", "m"]),
], [
  ["sideLengths"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHYgPSBzZWxmLnZlcnRleENvb3JkaW5hdGVzOwoJCTJMLnRvKHYuc2l6ZSArIDFMKS5jb2xsZWN0IHsgOmkgfAoJCQl2LmF0V3JhcChpKS5ldWNsaWRlYW5EaXN0YW5jZSh2LmF0V3JhcChpICsgMUwpKQoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _v = _vertexCoordinates_1(_self);
    return _collect_2(
      _to_2(2n, _plusSign_2(_size_1(_v), 1n)),
      sl.annotateFunction(function (_i) {
        /* Statements */
        return _euclideanDistance_2(
          _atWrap_2(_v, _i),
          _atWrap_2(_v, _plusSign_2(_i, 1n)),
        );
      }, ["i"]),
    );
  }, ["self"]),
], [
  ["signedArea"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi52ZXJ0ZXhDb29yZGluYXRlcy5zaG9lbGFjZUZvcm11bGEKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _shoelaceFormula_1(_vertexCoordinates_1(_self));
  }, ["self"]),
], [
  ["sutherlandHodgmanAlgorithm"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJc2VsZi52ZXJ0ZXhDb29yZGluYXRlcy5zdXRoZXJsYW5kSG9kZ21hbkFsZ29yaXRobSgKCQkJb3BlcmFuZC52ZXJ0ZXhDb29yZGluYXRlcwoJCSkuUG9seWdvbgoJfQ==",
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    return _Polygon_1(
      _sutherlandHodgmanAlgorithm_2(
        _vertexCoordinates_1(_self),
        _vertexCoordinates_1(_operand),
      ),
    );
  }, ["self", "operand"]),
], [
  ["svgFragment"],
  ["self", "options"],
  "eyA6c2VsZiA6b3B0aW9ucyB8CgkJJzxwb2x5Z29uIHBvaW50cz0iJSIgLz4nLmZvcm1hdCgKCQkJWwoJCQkJc2VsZi52ZXJ0ZXhDb29yZGluYXRlcy5hc1N2Z1BvaW50TGlzdChvcHRpb25zKQoJCQldCgkJKQoJfQ==",
  sl.annotateFunction(function (_self, _options) {
    /* Statements */
    return _format_2('<polygon points="%" />', [
      _asSvgPointList_2(_vertexCoordinates_1(_self), _options),
    ]);
  }, ["self", "options"]),
], [
  ["translate"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJc2VsZi52ZXJ0ZXhDb29yZGluYXRlcy5jb2xsZWN0IHsgOmVhY2ggfAoJCQllYWNoICsgb3BlcmFuZAoJCX0uUG9seWdvbgoJfQ==",
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    return _Polygon_1(
      _collect_2(
        _vertexCoordinates_1(_self),
        sl.annotateFunction(function (_each) {
          /* Statements */
          return _plusSign_2(_each, _operand);
        }, ["each"]),
      ),
    );
  }, ["self", "operand"]),
], [
  ["triangulation"],
  ["self"],
  "eyA6c2VsZiB8CgkJKHNlbGYuZW1iZWRkaW5nRGltZW5zaW9uID0gMkwpLmlmIHsKCQkJRmxvYXQoc2VsZi52ZXJ0ZXhDb29yZGluYXRlcykKCQkJLnVuY2hlY2tlZFBvbHlnb25Ucmlhbmd1bGF0aW9uCgkJCS5MCgkJfSB7CgkJCXNlbGYuZXJyb3IoJ3RyaWFuZ3VsYXRpb24nKQoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _equalsSign_2(_embeddingDimension_1(_self), 2n),
      sl.annotateFunction(function () {
        /* Statements */
        return _L_1(
          _uncheckedPolygonTriangulation_1(
            _Float_1(_vertexCoordinates_1(_self)),
          ),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "triangulation");
      }, []),
    );
  }, ["self"]),
], [
  ["vertexAngle"],
  ["self", "i"],
  "eyA6c2VsZiA6aSB8CgkJc2VsZi52ZXJ0ZXhDb29yZGluYXRlcy5wb2x5Z29uVmVydGV4QW5nbGUoaSkKCX0=",
  sl.annotateFunction(function (_self, _i) {
    /* Statements */
    return _polygonVertexAngle_2(_vertexCoordinates_1(_self), _i);
  }, ["self", "i"]),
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
_declareMethodList_3(["List"], "Polygon", [[
  ["Polygon"],
  ["self"],
  "eyA6c2VsZiB8CgkJKHNlbGYuZGVwdGggPiAzKS5pZiB7CgkJCXNlbGYuY29sbGVjdChQb2x5Z29uLzEpCgkJfSB7CgkJCXVuY2hlY2tlZFBvbHlnb24oc2VsZikKCQl9Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _greaterThanSign_2(_depth_1(_self), 3n),
      sl.annotateFunction(function () {
        /* Statements */
        return _collect_2(_self, _Polygon_1);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _uncheckedPolygon_1(_self);
      }, []),
    );
  }, ["self"]),
], [
  ["crossingNumber"],
  ["self", "aPoint"],
  "eyA6c2VsZiA6YVBvaW50IHwKCQlzZWxmLmluY2x1ZGVzKGFQb2ludCkuaWYgewoJCQkwCgkJfSB7CgkJCWxldCBbeCwgeV0gPSBhUG9pbnQ7CgkJCWxldCBhbnN3ZXIgPSAwOwoJCQkxLnRvRG8oc2VsZi5zaXplKSB7IDppIHwKCQkJCWxldCBbeDEsIHkxXSA9IHNlbGYuYXQoaSk7CgkJCQlsZXQgW3gyLCB5Ml0gPSBzZWxmLmF0V3JhcChpICsgMSk7CgkJCQkoCgkJCQkJKCgoeTIgPD0geSkgJiB7IHkgPCB5MSB9KSB8IHsgKHkxIDw9IHkpICYgeyB5IDwgeTIgfSB9KQoJCQkJCSYKCQkJCQl7IHggPCAoKHgxIC0geDIpICogKHkgLSB5MikgLyAoeTEgLSB5MikgKyB4MikgfQoJCQkJKS5pZlRydWUgewoJCQkJCWFuc3dlciA6PSBhbnN3ZXIgKyAxCgkJCQl9CgkJCX07CgkJCWFuc3dlcgoJCX0KCX0=",
  sl.annotateFunction(function (_self, _aPoint) {
    /* Statements */
    return _if_3(
      _includes_2(_self, _aPoint),
      sl.annotateFunction(function () {
        /* Statements */
        return 0n;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let __SplVar1 = _assertIsOfSize_2(_aPoint, 2n);
        let _x = _at_2(__SplVar1, 1n);
        let _y = _at_2(__SplVar1, 2n);
        let _answer = 0n;
        _toDo_3(
          1n,
          _size_1(_self),
          sl.annotateFunction(function (_i) {
            /* Statements */
            let __SplVar2 = _assertIsOfSize_2(_at_2(_self, _i), 2n);
            let _x1 = _at_2(__SplVar2, 1n);
            let _y1 = _at_2(__SplVar2, 2n);
            let __SplVar3 = _assertIsOfSize_2(
              _atWrap_2(_self, _plusSign_2(_i, 1n)),
              2n,
            );
            let _x2 = _at_2(__SplVar3, 1n);
            let _y2 = _at_2(__SplVar3, 2n);
            return _ifTrue_2(
              _ampersand_2(
                _verticalLine_2(
                  _ampersand_2(
                    _lessThanSignEqualsSign_2(_y2, _y),
                    sl.annotateFunction(function () {
                      /* Statements */
                      return _lessThanSign_2(_y, _y1);
                    }, []),
                  ),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _ampersand_2(
                      _lessThanSignEqualsSign_2(_y1, _y),
                      sl.annotateFunction(function () {
                        /* Statements */
                        return _lessThanSign_2(_y, _y2);
                      }, []),
                    );
                  }, []),
                ),
                sl.annotateFunction(function () {
                  /* Statements */
                  return _lessThanSign_2(
                    _x,
                    _plusSign_2(
                      _solidus_2(
                        _asterisk_2(
                          _hyphenMinus_2(_x1, _x2),
                          _hyphenMinus_2(_y, _y2),
                        ),
                        _hyphenMinus_2(_y1, _y2),
                      ),
                      _x2,
                    ),
                  );
                }, []),
              ),
              sl.annotateFunction(function () {
                /* Statements */
                return _answer = _plusSign_2(_answer, 1n);
              }, []),
            );
          }, ["i"]),
        );
        return _answer;
      }, []),
    );
  }, ["self", "aPoint"]),
], [
  ["derivedPolygon"],
  ["self", "r"],
  "eyA6c2VsZiA6ciB8CgkJMS50byhzZWxmLnNpemUpLmNvbGxlY3QgeyA6aSB8CgkJCWxldCBhID0gc2VsZi5hdChpKTsKCQkJbGV0IGIgPSBzZWxmLmF0V3JhcChpICsgMSk7CgkJCShhICogcikgKyAoYiAqICgxIC0gcikpCgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _r) {
    /* Statements */
    return _collect_2(
      _to_2(1n, _size_1(_self)),
      sl.annotateFunction(function (_i) {
        /* Statements */
        let _a = _at_2(_self, _i);
        let _b = _atWrap_2(_self, _plusSign_2(_i, 1n));
        return _plusSign_2(
          _asterisk_2(_a, _r),
          _asterisk_2(_b, _hyphenMinus_2(1n, _r)),
        );
      }, ["i"]),
    );
  }, ["self", "r"]),
], [
  ["midpointPolygon"],
  ["self"],
  "eyA6c2VsZiB8CgkJMS50byhzZWxmLnNpemUpLmNvbGxlY3QgeyA6aSB8CgkJCVtzZWxmLmF0KGkpLCBzZWxmLmF0V3JhcChpICsgMSldLm1pZHBvaW50CgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _collect_2(
      _to_2(1n, _size_1(_self)),
      sl.annotateFunction(function (_i) {
        /* Statements */
        return _midpoint_1([
          _at_2(_self, _i),
          _atWrap_2(_self, _plusSign_2(_i, 1n)),
        ]);
      }, ["i"]),
    );
  }, ["self"]),
], [
  ["midpointStretchingPolygon"],
  ["self", "o", "r", "thetaZero"],
  "eyA6c2VsZiA6byA6ciA6dGhldGFaZXJvIHwKCQlsZXQgYyA9IGN5Y2xpY1BvbHlnb24oc2VsZiwgbywgciwgdGhldGFaZXJvKTsKCQlsZXQgbSA9IGMubWlkcG9pbnRQb2x5Z29uOwoJCVBvbHlnb24oCgkJCW0udmVydGV4Q29vcmRpbmF0ZXMuY29sbGVjdCB7IDpwIHwKCQkJCWxldCB0aGV0YSA9IFsxIDBdLnZlY3RvckFuZ2xlKHAsICdDb3VudGVyQ2xvY2t3aXNlJyk7CgkJCQlvICsgW3IsIHRoZXRhXS5mcm9tUG9sYXJDb29yZGluYXRlcwoJCQl9CgkJKQoJfQ==",
  sl.annotateFunction(function (_self, _o, _r, _thetaZero) {
    /* Statements */
    let _c = _cyclicPolygon_4(_self, _o, _r, _thetaZero);
    let _m = _midpointPolygon_1(_c);
    return _Polygon_1(
      _collect_2(
        _vertexCoordinates_1(_m),
        sl.annotateFunction(function (_p) {
          /* Statements */
          let _theta = _vectorAngle_3([1n, 0n], _p, "CounterClockwise");
          return _plusSign_2(_o, _fromPolarCoordinates_1([_r, _theta]));
        }, ["p"]),
      ),
    );
  }, ["self", "o", "r", "thetaZero"]),
], [
  ["midpointTriangles"],
  ["v"],
  "eyA6diB8CgkJbGV0IGsgPSB2LnNpemU7CgkJbGV0IG0gPSB2Lm1pZHBvaW50UG9seWdvbjsKCQkxOmsuY29sbGVjdCB7IDppIHwKCQkJWwoJCQkJbS5hdFdyYXAoaSAtIDEpLAoJCQkJdltpXSwKCQkJCW0uYXRXcmFwKGkpCgkJCV0KCQl9Cgl9",
  sl.annotateFunction(function (_v) {
    /* Statements */
    let _k = _size_1(_v);
    let _m = _midpointPolygon_1(_v);
    return _collect_2(
      _Range_2(1n, _k),
      sl.annotateFunction(function (_i) {
        /* Statements */
        return [
          _atWrap_2(_m, _hyphenMinus_2(_i, 1n)),
          _at_2(_v, _i),
          _atWrap_2(_m, _i),
        ];
      }, ["i"]),
    );
  }, ["v"]),
], [
  ["parallelogram"],
  ["p", "v"],
  "eyA6cCA6diB8CgkJbGV0IFt2MSwgdjJdID0gdjsKCQlQb2x5Z29uKFtwLCBwICsgdjEsIHAgKyB2MSArIHYyLCBwICsgdjJdKQoJfQ==",
  sl.annotateFunction(function (_p, _v) {
    /* Statements */
    let __SplVar4 = _assertIsOfSize_2(_v, 2n);
    let _v1 = _at_2(__SplVar4, 1n);
    let _v2 = _at_2(__SplVar4, 2n);
    return _Polygon_1([
      _p,
      _plusSign_2(_p, _v1),
      _plusSign_2(_plusSign_2(_p, _v1), _v2),
      _plusSign_2(_p, _v2),
    ]);
  }, ["p", "v"]),
], [
  ["pentagram"],
  ["center", "radius", "theta"],
  "eyA6Y2VudGVyIDpyYWRpdXMgOnRoZXRhIHwKCQlzdGFyUG9seWdvbig1LCAyLCBjZW50ZXIsIHJhZGl1cywgdGhldGEpCgl9",
  sl.annotateFunction(function (_center, _radius, _theta) {
    /* Statements */
    return _starPolygon_5(5n, 2n, _center, _radius, _theta);
  }, ["center", "radius", "theta"]),
], [
  ["polygonArcLength"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5wb2x5bGluZUFyY0xlbmd0aCArIHNlbGYubGFzdC5ldWNsaWRlYW5EaXN0YW5jZShzZWxmLmZpcnN0KQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _plusSign_2(
      _polylineArcLength_1(_self),
      _euclideanDistance_2(_last_1(_self), _first_1(_self)),
    );
  }, ["self"]),
], [
  ["polygonCentroid"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IG4gPSBzZWxmLnNpemU7CgkJbGV0IG0gPSAxIC8gKHNlbGYuc2hvZWxhY2VGb3JtdWxhICogNik7CgkJbGV0IHAgPSBzZWxmOwoJCWxldCB4ID0gMDsKCQlsZXQgeSA9IDA7CgkJMS50b0RvKG4pIHsgOmkgfAoJCQlsZXQgaiA9IChpID0gbikuaWYgeyAxIH0geyBpICsgMX07CgkJCWxldCBkID0gKHBbaV1bMV0gKiBwW2pdWzJdKSAtIChwW2pdWzFdICogcFtpXVsyXSk7CgkJCXggOj0geCArICgocFtpXVsxXSArIHBbal1bMV0pICogZCk7CgkJCXkgOj0geSArICgocFtpXVsyXSArIHBbal1bMl0pICogZCkKCQl9OwoJCVt4IHldICogbQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _n = _size_1(_self);
    let _m = _solidus_2(1n, _asterisk_2(_shoelaceFormula_1(_self), 6n));
    let _p = _self;
    let _x = 0n;
    let _y = 0n;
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
        _x = _plusSign_2(
          _x,
          _asterisk_2(
            _plusSign_2(_at_2(_at_2(_p, _i), 1n), _at_2(_at_2(_p, _j), 1n)),
            _d,
          ),
        );
        return _y = _plusSign_2(
          _y,
          _asterisk_2(
            _plusSign_2(_at_2(_at_2(_p, _i), 2n), _at_2(_at_2(_p, _j), 2n)),
            _d,
          ),
        );
      }, ["i"]),
    );
    return _asterisk_2([_x, _y], _m);
  }, ["self"]),
], [
  ["polygonExteriorAngles"],
  ["self"],
  "eyA6c2VsZiB8CgkJMS5waSAtIHNlbGYucG9seWdvbkludGVyaW9yQW5nbGVzCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _hyphenMinus_2(_pi_1(1n), _polygonInteriorAngles_1(_self));
  }, ["self"]),
], [
  ["polygonInteriorAngles"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IG4gPSBzZWxmLnNpemU7CgkJbGV0IGFuc3dlciA9IFtdOwoJCTEudG8oc2VsZi5zaXplKS5jb2xsZWN0IHsgOmkgfAoJCQlzZWxmLnBvbHlnb25WZXJ0ZXhBbmdsZShpKQoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _n = _size_1(_self);
    let _answer = [];
    return _collect_2(
      _to_2(1n, _size_1(_self)),
      sl.annotateFunction(function (_i) {
        /* Statements */
        return _polygonVertexAngle_2(_self, _i);
      }, ["i"]),
    );
  }, ["self"]),
], [
  ["polygonVertexAngle"],
  ["self", "j"],
  "eyA6c2VsZiA6aiB8CgkJbGV0IG4gPSBzZWxmLnNpemU7CgkJbGV0IHAgPSBzZWxmLmF0KGopOwoJCWxldCBxMSA9IHNlbGYuYXRXcmFwKGogKyAxKTsKCQlsZXQgcTIgPSBzZWxmLmF0V3JhcChqIC0gMSk7CgkJKHAgLT4gW3ExLCBxMl0pLnBsYW5hckFuZ2xlCgl9",
  sl.annotateFunction(function (_self, _j) {
    /* Statements */
    let _n = _size_1(_self);
    let _p = _at_2(_self, _j);
    let _q1 = _atWrap_2(_self, _plusSign_2(_j, 1n));
    let _q2 = _atWrap_2(_self, _hyphenMinus_2(_j, 1n));
    return _planarAngle_1(_hyphenMinusGreaterThanSign_2(_p, [_q1, _q2]));
  }, ["self", "j"]),
], [
  ["rotatePolygonVertices"],
  ["a", "n", "m"],
  "eyA6YSA6biA6bSB8CgkJbGV0IGsgPSBhLnNpemU7CgkJbGV0IGIgPSBhICsrIFthWzFdXTsKCQliLnBhcnRpdGlvbigyLCAxKS5jb2xsZWN0IHsgOnUgfAoJCQlsZXQgW3AsIHFdID0gdTsKCQkJbGV0IFtyLCB0aGV0YV0gPSAocSAtIHApLnRvUG9sYXJDb29yZGluYXRlczsKCQkJcCArIFtyICogbSwgdGhldGEgKyBuXS5mcm9tUG9sYXJDb29yZGluYXRlcwoJCX0KCX0=",
  sl.annotateFunction(function (_a, _n, _m) {
    /* Statements */
    let _k = _size_1(_a);
    let _b = _plusSignPlusSign_2(_a, [_at_2(_a, 1n)]);
    return _collect_2(
      _partition_3(_b, 2n, 1n),
      sl.annotateFunction(function (_u) {
        /* Statements */
        let __SplVar5 = _assertIsOfSize_2(_u, 2n);
        let _p = _at_2(__SplVar5, 1n);
        let _q = _at_2(__SplVar5, 2n);
        let __SplVar6 = _assertIsOfSize_2(
          _toPolarCoordinates_1(_hyphenMinus_2(_q, _p)),
          2n,
        );
        let _r = _at_2(__SplVar6, 1n);
        let _theta = _at_2(__SplVar6, 2n);
        return _plusSign_2(
          _p,
          _fromPolarCoordinates_1([
            _asterisk_2(_r, _m),
            _plusSign_2(_theta, _n),
          ]),
        );
      }, ["u"]),
    );
  }, ["a", "n", "m"]),
], [
  ["windingNumber"],
  ["self", "aPoint"],
  "eyA6c2VsZiA6YVBvaW50IHwKCQlsZXQgYW5zd2VyID0gMDsKCQlsZXQgaXNMZWZ0ID0geyA6eDEgOnkxIDp4MiA6eTIgOnggOnkgfAoJCQkoKHgyIC0geDEpICogKHkgLSB5MSkpIC0gKCh4IC0geDEpICogKHkyIC0geTEpKQoJCX07CgkJbGV0IFt4LCB5XSA9IGFQb2ludDsKCQkxLnRvRG8oc2VsZi5zaXplKSB7IDppIHwKCQkJbGV0IFt4MSwgeTFdID0gc2VsZi5hdChpKTsKCQkJbGV0IFt4MiwgeTJdID0gc2VsZi5hdFdyYXAoaSArIDEpOwoJCQkoeTEgPD0geSkuaWYgewoJCQkJKHkyID4geSAmIHsgaXNMZWZ0KHgxLCB5MSwgeDIsIHkyLCB4LCB5KSA+IDAgfSkuaWZUcnVlIHsKCQkJCQlhbnN3ZXIgOj0gYW5zd2VyICsgMQoJCQkJfQoJCQl9IHsKCQkJCSh5MiA8PSB5ICYgeyBpc0xlZnQoeDEsIHkxLCB4MiwgeTIsIHgsIHkpIDwgMCB9KS5pZlRydWUgewoJCQkJCWFuc3dlciA6PSBhbnN3ZXIgLSAxCgkJCQl9CgkJCX0KCQl9OwoJCWFuc3dlcgoJfQ==",
  sl.annotateFunction(function (_self, _aPoint) {
    /* Statements */
    let _answer = 0n;
    let _isLeft_6 = sl.annotateFunction(function (_x1, _y1, _x2, _y2, _x, _y) {
      /* Statements */
      return _hyphenMinus_2(
        _asterisk_2(_hyphenMinus_2(_x2, _x1), _hyphenMinus_2(_y, _y1)),
        _asterisk_2(_hyphenMinus_2(_x, _x1), _hyphenMinus_2(_y2, _y1)),
      );
    }, ["x1", "y1", "x2", "y2", "x", "y"]);
    sl.splArityCheck(_isLeft_6, 6, "Initializer: _isLeft_6");
    let __SplVar7 = _assertIsOfSize_2(_aPoint, 2n);
    let _x = _at_2(__SplVar7, 1n);
    let _y = _at_2(__SplVar7, 2n);
    _toDo_3(
      1n,
      _size_1(_self),
      sl.annotateFunction(function (_i) {
        /* Statements */
        let __SplVar8 = _assertIsOfSize_2(_at_2(_self, _i), 2n);
        let _x1 = _at_2(__SplVar8, 1n);
        let _y1 = _at_2(__SplVar8, 2n);
        let __SplVar9 = _assertIsOfSize_2(
          _atWrap_2(_self, _plusSign_2(_i, 1n)),
          2n,
        );
        let _x2 = _at_2(__SplVar9, 1n);
        let _y2 = _at_2(__SplVar9, 2n);
        return _if_3(
          _lessThanSignEqualsSign_2(_y1, _y),
          sl.annotateFunction(function () {
            /* Statements */
            return _ifTrue_2(
              _ampersand_2(
                _greaterThanSign_2(_y2, _y),
                sl.annotateFunction(function () {
                  /* Statements */
                  return _greaterThanSign_2(
                    _isLeft_6(_x1, _y1, _x2, _y2, _x, _y),
                    0n,
                  );
                }, []),
              ),
              sl.annotateFunction(function () {
                /* Statements */
                return _answer = _plusSign_2(_answer, 1n);
              }, []),
            );
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _ifTrue_2(
              _ampersand_2(
                _lessThanSignEqualsSign_2(_y2, _y),
                sl.annotateFunction(function () {
                  /* Statements */
                  return _lessThanSign_2(
                    _isLeft_6(_x1, _y1, _x2, _y2, _x, _y),
                    0n,
                  );
                }, []),
              ),
              sl.annotateFunction(function () {
                /* Statements */
                return _answer = _hyphenMinus_2(_answer, 1n);
              }, []),
            );
          }, []),
        );
      }, ["i"]),
    );
    return _answer;
  }, ["self", "aPoint"]),
]]);
_declareMethodList_3(["Integer", "@SmallInteger"], "Polygon", [[
  ["regularPolygon"],
  ["self", "center", "radius", "theta"],
  "eyA6c2VsZiA6Y2VudGVyIDpyYWRpdXMgOnRoZXRhIHwKCQlQb2x5Z29uKAoJCQlzZWxmLmNpcmNsZVBvaW50cyhjZW50ZXIsIHJhZGl1cywgdGhldGEpCgkJKQoJfQ==",
  sl.annotateFunction(function (_self, _center, _radius, _theta) {
    /* Statements */
    return _Polygon_1(_circlePoints_4(_self, _center, _radius, _theta));
  }, ["self", "center", "radius", "theta"]),
], [
  ["regularPolygon"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5yZWd1bGFyUG9seWdvbihbMCAwXSwgMSwgMCkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _regularPolygon_4(_self, [0n, 0n], 1n, 0n);
  }, ["self"]),
], [
  ["starFigure"],
  ["p", "q"],
  "eyA6cCA6cSB8CgkJaXNDb3ByaW1lKHAsIHEpLmlmIHsKCQkJW3AsIHFdLmVycm9yKCdzdGFyRmlndXJlOiBjb3ByaW1lJykKCQl9IHsKCQkJbGV0IG4gPSBwIC8vIHE7CgkJCWxldCBtID0gcCAvLyBuOwoJCQlsZXQgdiA9IHAuY2lyY2xlUG9pbnRzKFswIDBdLCAxLCAwKTsKCQkJbGV0IGkgPSBbMCwgcSAuLiBuICogcSAtIDFdOwoJCQlHZW9tZXRyeUNvbGxlY3Rpb24oCgkJCQkxLnRvKG0pLmNvbGxlY3QgeyA6aiB8CgkJCQkJUG9seWdvbigKCQkJCQkJdi5hdEFsbCgoaSArIGopLm1vZChwLCAxKSsrIFtqXSkKCQkJCQkpCgkJCQl9CgkJCSkKCQl9Cgl9",
  sl.annotateFunction(function (_p, _q) {
    /* Statements */
    return _if_3(
      _isCoprime_2(_p, _q),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2([_p, _q], "starFigure: coprime");
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _n = _solidusSolidus_2(_p, _q);
        let _m = _solidusSolidus_2(_p, _n);
        let _v = _circlePoints_4(_p, [0n, 0n], 1n, 0n);
        let _i = _listThenTo_3(0n, _q, _hyphenMinus_2(_asterisk_2(_n, _q), 1n));
        return _GeometryCollection_1(
          _collect_2(
            _to_2(1n, _m),
            sl.annotateFunction(function (_j) {
              /* Statements */
              return _Polygon_1(
                _atAll_2(
                  _v,
                  _plusSignPlusSign_2(_mod_3(_plusSign_2(_i, _j), _p, 1n), [
                    _j,
                  ]),
                ),
              );
            }, ["j"]),
          ),
        );
      }, []),
    );
  }, ["p", "q"]),
], [
  ["starPolygon"],
  ["p", "q", "c", "r", "theta"],
  "eyA6cCA6cSA6YyA6ciA6dGhldGEgfAoJCWlzQ29wcmltZShwLCBxKS5pZiB7CgkJCWxldCB2ID0gcC5jaXJjbGVQb2ludHMoYywgciwgdGhldGEpOwoJCQlsZXQgaSA9IFsxLCAxICsgcSAuLiBwICogcV0ubW9kKHAsIDEpOwoJCQlQb2x5Z29uKAoJCQkJdi5hdEFsbChpKSArKyBbdi5maXJzdF0KCQkJKQoJCX0gewoJCQlbcCwgcV0uZXJyb3IoJ3N0YXJQb2x5Z29uOiBub3QgY29wcmltZScpCgkJfQoJfQ==",
  sl.annotateFunction(function (_p, _q, _c, _r, _theta) {
    /* Statements */
    return _if_3(
      _isCoprime_2(_p, _q),
      sl.annotateFunction(function () {
        /* Statements */
        let _v = _circlePoints_4(_p, _c, _r, _theta);
        let _i = _mod_3(
          _listThenTo_3(1n, _plusSign_2(1n, _q), _asterisk_2(_p, _q)),
          _p,
          1n,
        );
        return _Polygon_1(
          _plusSignPlusSign_2(_atAll_2(_v, _i), [_first_1(_v)]),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2([_p, _q], "starPolygon: not coprime");
      }, []),
    );
  }, ["p", "q", "c", "r", "theta"]),
], [
  ["starPolygon"],
  ["p", "q"],
  "eyA6cCA6cSB8CgkJc3RhclBvbHlnb24ocCwgcSwgWzAgMF0sIDEsIDApCgl9",
  sl.annotateFunction(function (_p, _q) {
    /* Statements */
    return _starPolygon_5(_p, _q, [0n, 0n], 1n, 0n);
  }, ["p", "q"]),
], [
  ["trapezoid"],
  ["a", "alpha", "b", "beta"],
  "eyA6YSA6YWxwaGEgOmIgOmJldGEgfAoJCWxldCBwID0gKC1hICsgYikgKiBhbHBoYS5jb3MgKiAoYWxwaGEgKyBiZXRhKS5jc2MgKiBiZXRhLnNpbjsKCQlsZXQgcSA9ICgtYSArIGIpICogKGFscGhhICsgYmV0YSkuY3NjICogYWxwaGEuc2luICogYmV0YS5zaW47CgkJWwoJCQlbMCwgMF0sCgkJCVtwLCBxXSwKCQkJW2EgKyBwLCBxXSwKCQkJW2IsIDBdCgkJXS5Qb2x5Z29uCgl9",
  sl.annotateFunction(function (_a, _alpha, _b, _beta) {
    /* Statements */
    let _p = _asterisk_2(
      _asterisk_2(
        _asterisk_2(_plusSign_2(_negate_1(_a), _b), _cos_1(_alpha)),
        _csc_1(_plusSign_2(_alpha, _beta)),
      ),
      _sin_1(_beta),
    );
    let _q = _asterisk_2(
      _asterisk_2(
        _asterisk_2(
          _plusSign_2(_negate_1(_a), _b),
          _csc_1(_plusSign_2(_alpha, _beta)),
        ),
        _sin_1(_alpha),
      ),
      _sin_1(_beta),
    );
    return _Polygon_1([[0n, 0n], [_p, _q], [_plusSign_2(_a, _p), _q], [
      _b,
      0n,
    ]]);
  }, ["a", "alpha", "b", "beta"]),
]]);
_declareMethodList_3(["@RandomNumberGenerator"], "Polygon", [[
  ["randomConvexHullPolygon"],
  ["r", "d", "n", "shape"],
  "eyA6ciA6ZCA6biA6c2hhcGUgfAoJCXsKCQkJci5yYW5kb21Db252ZXhIdWxsUG9seWdvbihkLCBuKQoJCX0gISBzaGFwZQoJfQ==",
  sl.annotateFunction(function (_r, _d, _n, _shape) {
    /* Statements */
    return _exclamationMark_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _randomConvexHullPolygon_3(_r, _d, _n);
      }, []),
      _shape,
    );
  }, ["r", "d", "n", "shape"]),
], [
  ["randomConvexHullPolygon"],
  ["r", "d", "n"],
  "eyA6ciA6ZCA6biB8CgkJZC5yYW5kb21WYXJpYXRlKHIsIFtuXSkuY29udmV4SHVsbC5Qb2x5Z29uCgl9",
  sl.annotateFunction(function (_r, _d, _n) {
    /* Statements */
    return _Polygon_1(_convexHull_1(_randomVariate_3(_d, _r, [_n])));
  }, ["r", "d", "n"]),
], [
  ["randomSimplePolygon"],
  ["r", "n", "shape"],
  "eyA6ciA6biA6c2hhcGUgfAoJCXsKCQkJci5yYW5kb21TaW1wbGVQb2x5Z29uKG4pCgkJfSAhIHNoYXBlCgl9",
  sl.annotateFunction(function (_r, _n, _shape) {
    /* Statements */
    return _exclamationMark_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _randomSimplePolygon_2(_r, _n);
      }, []),
      _shape,
    );
  }, ["r", "n", "shape"]),
], [
  ["randomSimplePolygon"],
  ["r", "n"],
  "eyA6ciA6biB8CgkJbGV0IHAgPSByLnJhbmRvbVJlYWwoWzAgMV0sIFtuIDJdKTsKCQlsZXQgW18sIGldID0gcC5maW5kU2hvcnRlc3RUb3VyOwoJCShwLmF0QWxsKGkpKS5Qb2x5Z29uCgl9",
  sl.annotateFunction(function (_r, _n) {
    /* Statements */
    let _p = _randomReal_3(_r, [0n, 1n], [_n, 2n]);
    let __SplVar10 = _assertIsOfSize_2(_findShortestTour_1(_p), 2n);
    let __SplUnused11 = _at_2(__SplVar10, 1n);
    let _i = _at_2(__SplVar10, 2n);
    return _Polygon_1(_atAll_2(_p, _i));
  }, ["r", "n"]),
], [
  ["randomStarConvexPolygon"],
  ["self", "k", "minRadius", "maxRadius"],
  "eyA6c2VsZiA6ayA6bWluUmFkaXVzIDptYXhSYWRpdXMgfAoJCWxldCBkID0gMjsKCQlsZXQgciA9IHNlbGYucmFuZG9tUmVhbChbbWluUmFkaXVzLCBtYXhSYWRpdXNdLCBba10pOwoJCShkID0gMikuaWYgewoJCQlsZXQgdGhldGEgPSBzZWxmLnJhbmRvbVJlYWwoWzAsIDIucGldLCBba10pLnNvcnQ7CgkJCXIud2l0aENvbGxlY3QodGhldGEpIHsgOmkgOmogfAoJCQkJW2kgal0uZnJvbVBvbGFyQ29vcmRpbmF0ZXMKCQkJfS5Qb2x5Z29uCgkJfSB7CgkJCShkID0gMykuaWYgewoJCQkJc2VsZi51bmltcGxlbWVudGVkQ2FzZSgncmFuZG9tU3RhckNvbnZleFBvbHlnb24nKQoJCQl9IHsKCQkJCXNlbGYuZXJyb3IoJ3JhbmRvbVN0YXJDb252ZXhQb2x5Z29uOiBkPXsyLDN9JykKCQkJfQoJCX0KCX0=",
  sl.annotateFunction(function (_self, _k, _minRadius, _maxRadius) {
    /* Statements */
    let _d = 2n;
    let _r = _randomReal_3(_self, [_minRadius, _maxRadius], [_k]);
    return _if_3(
      _equalsSign_2(_d, 2n),
      sl.annotateFunction(function () {
        /* Statements */
        let _theta = _sort_1(_randomReal_3(_self, [0n, _pi_1(2n)], [_k]));
        return _Polygon_1(
          _withCollect_3(
            _r,
            _theta,
            sl.annotateFunction(function (_i, _j) {
              /* Statements */
              return _fromPolarCoordinates_1([_i, _j]);
            }, ["i", "j"]),
          ),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _equalsSign_2(_d, 3n),
          sl.annotateFunction(function () {
            /* Statements */
            return _unimplementedCase_2(_self, "randomStarConvexPolygon");
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _error_2(_self, "randomStarConvexPolygon: d={2,3}");
          }, []),
        );
      }, []),
    );
  }, ["self", "k", "minRadius", "maxRadius"]),
]]);
_declareMethodList_3(["List"], "Polygon", [[
  ["cyclicPolygon"],
  ["self", "o", "r", "thetaZero"],
  "eyA6c2VsZiA6byA6ciA6dGhldGFaZXJvIHwKCQlsZXQgayA9IHNlbGYuc2l6ZTsKCQkoayA+PSAzKS5pZiB7CgkJCVBvbHlnb24oCgkJCQlzZWxmLmNvbGxlY3QgeyA6dGhldGEgfAoJCQkJCW8gKyBbciwgdGhldGFaZXJvICsgdGhldGFdLmZyb21Qb2xhckNvb3JkaW5hdGVzCgkJCQl9CgkJCSkKCQl9IHsKCQkJc2VsZi5lcnJvcignY3ljbGljUG9seWdvbjogazwzJykKCQl9Cgl9",
  sl.annotateFunction(function (_self, _o, _r, _thetaZero) {
    /* Statements */
    let _k = _size_1(_self);
    return _if_3(
      _greaterThanSignEqualsSign_2(_k, 3n),
      sl.annotateFunction(function () {
        /* Statements */
        return _Polygon_1(
          _collect_2(
            _self,
            sl.annotateFunction(function (_theta) {
              /* Statements */
              return _plusSign_2(
                _o,
                _fromPolarCoordinates_1([_r, _plusSign_2(_thetaZero, _theta)]),
              );
            }, ["theta"]),
          ),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "cyclicPolygon: k<3");
      }, []),
    );
  }, ["self", "o", "r", "thetaZero"]),
], [
  ["cyclicQuadrilateral"],
  ["self", "o", "r", "thetaZero"],
  "eyA6c2VsZiA6byA6ciA6dGhldGFaZXJvIHwKCQkoc2VsZi5zaXplID0gNCkuaWYgewoJCQljeWNsaWNQb2x5Z29uKHNlbGYsIG8sIHIsIHRoZXRhWmVybykKCQl9IHsKCQkJc2VsZi5lcnJvcignY3ljbGljUXVhZHJpbGF0ZXJhbDogayE9NCcpCgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _o, _r, _thetaZero) {
    /* Statements */
    return _if_3(
      _equalsSign_2(_size_1(_self), 4n),
      sl.annotateFunction(function () {
        /* Statements */
        return _cyclicPolygon_4(_self, _o, _r, _thetaZero);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "cyclicQuadrilateral: k!=4");
      }, []),
    );
  }, ["self", "o", "r", "thetaZero"]),
], [
  ["sutherlandHodgmanAlgorithm"],
  ["subjectPolygon", "clipPolygon"],
  "eyA6c3ViamVjdFBvbHlnb24gOmNsaXBQb2x5Z29uIHwKCQlsZXQgb3V0cHV0TGlzdCA9IHN1YmplY3RQb2x5Z29uOwoJCWxldCBjcDEgPSBjbGlwUG9seWdvbi5sYXN0OwoJCWxldCBjcDIgPSBuaWw7CgkJbGV0IHMgPSBuaWw7CgkJbGV0IGUgPSBuaWw7CgkJbGV0IGluc2lkZSA9IHsgOnAgfAoJCQkoKGNwMlsxXSAtIGNwMVsxXSkgKiAocFsyXSAtIGNwMVsyXSkpID4gKChjcDJbMl0gLSBjcDFbMl0pICogKHBbMV0gLSBjcDFbMV0pKQoJCX07CgkJbGV0IGNvbXB1dGVJbnRlcnNlY3Rpb24gPSB7CgkJCWxldCBkYyA9IFtjcDFbMV0gLSBjcDJbMV0sIGNwMVsyXSAtIGNwMlsyXV07CgkJCWxldCBkcCA9IFtzWzFdIC0gZVsxXSwgc1syXSAtIGVbMl1dOwoJCQlsZXQgbjEgPSAoY3AxWzFdICogY3AyWzJdKSAtIChjcDFbMl0gKiBjcDJbMV0pOwoJCQlsZXQgbjIgPSAoc1sxXSAqIGVbMl0pIC0gKHNbMl0gKiBlWzFdKTsKCQkJbGV0IG4zID0gMSAvICgoZGNbMV0gKiBkcFsyXSkgLSAoZGNbMl0gKiBkcFsxXSkpOwoJCQlbKChuMSAqIGRwWzFdKSAtIChuMiAqIGRjWzFdKSkgKiBuMywgKChuMSAqIGRwWzJdKSAtIChuMiAqIGRjWzJdKSkgKiBuM10KCQl9OwoJCWNsaXBQb2x5Z29uLmRvIHsgOmNsaXBWZXJ0ZXggfAoJCQlsZXQgaW5wdXRMaXN0ID0gb3V0cHV0TGlzdDsKCQkJY3AyIDo9IGNsaXBWZXJ0ZXg7CgkJCW91dHB1dExpc3QgOj0gW107CgkJCXMgOj0gaW5wdXRMaXN0Lmxhc3Q7CgkJCWlucHV0TGlzdC5kbyB7IDpzdWJqZWN0VmVydGV4IHwKCQkJCWUgOj0gc3ViamVjdFZlcnRleDsKCQkJCWUuaW5zaWRlLmlmIHsKCQkJCQlzLmluc2lkZS5pZkZhbHNlIHsKCQkJCQkJb3V0cHV0TGlzdC5hZGQhKGNvbXB1dGVJbnRlcnNlY3Rpb24oKSkKCQkJCQl9OwoJCQkJCW91dHB1dExpc3QuYWRkIShlKQoJCQkJfSB7CgkJCQkJaW5zaWRlKHMpLmlmVHJ1ZSB7CgkJCQkJCW91dHB1dExpc3QuYWRkIShjb21wdXRlSW50ZXJzZWN0aW9uKCkpCgkJCQkJfQoJCQkJfTsKCQkJCXMgOj0gZQoJCQl9OwoJCQljcDEgOj0gY3AyCgkJfTsKCQlvdXRwdXRMaXN0Cgl9",
  sl.annotateFunction(function (_subjectPolygon, _clipPolygon) {
    /* Statements */
    let _outputList = _subjectPolygon;
    let _cp1 = _last_1(_clipPolygon);
    let _cp2 = null;
    let _s = null;
    let _e = null;
    let _inside_1 = sl.annotateFunction(function (_p) {
      /* Statements */
      return _greaterThanSign_2(
        _asterisk_2(
          _hyphenMinus_2(_at_2(_cp2, 1n), _at_2(_cp1, 1n)),
          _hyphenMinus_2(_at_2(_p, 2n), _at_2(_cp1, 2n)),
        ),
        _asterisk_2(
          _hyphenMinus_2(_at_2(_cp2, 2n), _at_2(_cp1, 2n)),
          _hyphenMinus_2(_at_2(_p, 1n), _at_2(_cp1, 1n)),
        ),
      );
    }, ["p"]);
    sl.splArityCheck(_inside_1, 1, "Initializer: _inside_1");
    let _computeIntersection_0 = sl.annotateFunction(function () {
      /* Statements */
      let _dc = [
        _hyphenMinus_2(_at_2(_cp1, 1n), _at_2(_cp2, 1n)),
        _hyphenMinus_2(_at_2(_cp1, 2n), _at_2(_cp2, 2n)),
      ];
      let _dp = [
        _hyphenMinus_2(_at_2(_s, 1n), _at_2(_e, 1n)),
        _hyphenMinus_2(_at_2(_s, 2n), _at_2(_e, 2n)),
      ];
      let _n1 = _hyphenMinus_2(
        _asterisk_2(_at_2(_cp1, 1n), _at_2(_cp2, 2n)),
        _asterisk_2(_at_2(_cp1, 2n), _at_2(_cp2, 1n)),
      );
      let _n2 = _hyphenMinus_2(
        _asterisk_2(_at_2(_s, 1n), _at_2(_e, 2n)),
        _asterisk_2(_at_2(_s, 2n), _at_2(_e, 1n)),
      );
      let _n3 = _solidus_2(
        1n,
        _hyphenMinus_2(
          _asterisk_2(_at_2(_dc, 1n), _at_2(_dp, 2n)),
          _asterisk_2(_at_2(_dc, 2n), _at_2(_dp, 1n)),
        ),
      );
      return [
        _asterisk_2(
          _hyphenMinus_2(
            _asterisk_2(_n1, _at_2(_dp, 1n)),
            _asterisk_2(_n2, _at_2(_dc, 1n)),
          ),
          _n3,
        ),
        _asterisk_2(
          _hyphenMinus_2(
            _asterisk_2(_n1, _at_2(_dp, 2n)),
            _asterisk_2(_n2, _at_2(_dc, 2n)),
          ),
          _n3,
        ),
      ];
    }, []);
    sl.splArityCheck(
      _computeIntersection_0,
      0,
      "Initializer: _computeIntersection_0",
    );
    _do_2(
      _clipPolygon,
      sl.annotateFunction(function (_clipVertex) {
        /* Statements */
        let _inputList = _outputList;
        _cp2 = _clipVertex;
        _outputList = [];
        _s = _last_1(_inputList);
        _do_2(
          _inputList,
          sl.annotateFunction(function (_subjectVertex) {
            /* Statements */
            _e = _subjectVertex;
            _if_3(
              _inside_1(_e),
              sl.annotateFunction(function () {
                /* Statements */
                _ifFalse_2(
                  _inside_1(_s),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _addInPlace_2(_outputList, _computeIntersection_0());
                  }, []),
                );
                return _addInPlace_2(_outputList, _e);
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                return _ifTrue_2(
                  _inside_1(_s),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _addInPlace_2(_outputList, _computeIntersection_0());
                  }, []),
                );
              }, []),
            );
            return _s = _e;
          }, ["subjectVertex"]),
        );
        return _cp1 = _cp2;
      }, ["clipVertex"]),
    );
    return _outputList;
  }, ["subjectPolygon", "clipPolygon"]),
], [
  ["uncheckedPolygonTriangulation"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQkvKiBodHRwczovL2dpdGh1Yi5jb20vbWFwYm94L2VhcmN1dC8gKi8KCQljb25zdCBhID0gc2wuZWFyY3V0KF9jYXRlbmF0ZV8xKF9zZWxmKSk7CgkJY29uc3QgbiA9IGEubGVuZ3RoIC8gMzsKCQljb25zdCBiID0gbmV3IEFycmF5KG4pOwoJCWZvciAobGV0IGkgPSAwOyBpIDwgbjsgaSsrKSB7CgkJCWxldCBjID0gbmV3IEFycmF5KDMpOwoJCQliW2ldID0gYzsKCQkJZm9yIChsZXQgaiA9IDA7IGogPCAzOyBqKyspIHsKCQkJCWNbal0gPSBhWyhpICogMykgKyBqXSArIDE7CgkJCX0KCQl9CgkJcmV0dXJuIGI7CgkJPgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    const a = sl.earcut(_catenate_1(_self));
    const n = a.length / 3;
    const b = new Array(n);
    for (let i = 0; i < n; i++) {
      let c = new Array(3);
      b[i] = c;
      for (let j = 0; j < 3; j++) {
        c[j] = a[(i * 3) + j] + 1;
      }
    }
    return b;
  }, ["self"]),
]]);
_declareMethodList_3(["List"], "Polygon", [[
  ["spirolateral"],
  ["a", "n", "theta", "k"],
  "eyA6YSA6biA6dGhldGEgOmsgfAoJCWxldCBpID0gMTsKCQlsZXQgcCA9IFswIDBdOwoJCWxldCBoID0gMDsKCQlsZXQgbSA9IDE7CgkJbGV0IHYgPSBbcF07CgkJewoJCQlsZXQgcSA9IHAgKyBbbSwgaF0uZnJvbVBvbGFyQ29vcmRpbmF0ZXM7CgkJCWxldCBvID0gKG0gKyAxKS5tb2QobiwgMSk7CgkJCWxldCB6ID0gYS5pbmNsdWRlcyhvKS5pZiB7IC0xIH0geyAxIH07CgkJCXYuYWRkIShxKTsKCQkJcCA6PSBxOwoJCQltIDo9IG87CgkJCWggOj0gKGggKyAoMS5waSArICh6ICogdGhldGEpKSkgJSAyLnBpOwoJCQlpIDo9IGkgKyAxCgkJfS5kb1doaWxlVHJ1ZSB7CgkJCShpIDwgaykgJiB7CgkJCQlwLmlzQ2xvc2UoWzAsIDBdKS5ub3QKCQkJfQoJCX07CgkJKGkgPCBrKS5pZlRydWUgewoJCQl2LnJlbW92ZUxhc3QhCgkJfTsKCQlQb2x5Z29uKHYpCgl9",
  sl.annotateFunction(function (_a, _n, _theta, _k) {
    /* Statements */
    let _i = 1n;
    let _p = [0n, 0n];
    let _h = 0n;
    let _m = 1n;
    let _v = [_p];
    _doWhileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        let _q = _plusSign_2(_p, _fromPolarCoordinates_1([_m, _h]));
        let _o = _mod_3(_plusSign_2(_m, 1n), _n, 1n);
        let _z = _if_3(
          _includes_2(_a, _o),
          sl.annotateFunction(function () {
            /* Statements */
            return -1n;
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return 1n;
          }, []),
        );
        _addInPlace_2(_v, _q);
        _p = _q;
        _m = _o;
        _h = _percentSign_2(
          _plusSign_2(_h, _plusSign_2(_pi_1(1n), _asterisk_2(_z, _theta))),
          _pi_1(2n),
        );
        return _i = _plusSign_2(_i, 1n);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _ampersand_2(
          _lessThanSign_2(_i, _k),
          sl.annotateFunction(function () {
            /* Statements */
            return _not_1(_isClose_2(_p, [0n, 0n]));
          }, []),
        );
      }, []),
    );
    _ifTrue_2(
      _lessThanSign_2(_i, _k),
      sl.annotateFunction(function () {
        /* Statements */
        return _removeLastInPlace_1(_v);
      }, []),
    );
    return _Polygon_1(_v);
  }, ["a", "n", "theta", "k"]),
], [
  ["spirolateral"],
  ["a", "n", "theta"],
  "eyA6YSA6biA6dGhldGEgfAoJCXNwaXJvbGF0ZXJhbChhLCBuLCB0aGV0YSwgMUU0KQoJfQ==",
  sl.annotateFunction(function (_a, _n, _theta) {
    /* Statements */
    return _spirolateral_4(_a, _n, _theta, _times_2(1n, _power_2(10n, 4n)));
  }, ["a", "n", "theta"]),
]]);
