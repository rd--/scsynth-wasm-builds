/*  Requires: LibraryItem  */

_declareTrait_2("@PolygonMesh", "PolygonMesh");
_declareMethodList_3(["@PolygonMesh"], "PolygonMesh", [[
  ["boundingBox"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi52ZXJ0ZXhDb29yZGluYXRlcy5jb29yZGluYXRlQm91bmRpbmdCb3gKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _coordinateBoundingBox_1(_vertexCoordinates_1(_self));
  }, ["self"]),
], [
  ["dimension"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5lbWJlZGRpbmdEaW1lbnNpb24KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _embeddingDimension_1(_self);
  }, ["self"]),
], [
  ["edgeCoordinates"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHZlcnRleENvb3JkaW5hdGVzID0gc2VsZi52ZXJ0ZXhDb29yZGluYXRlczsKCQlzZWxmLmVkZ2VMaXN0LmNvbGxlY3QgeyA6ZWFjaCB8CgkJCXZlcnRleENvb3JkaW5hdGVzLmF0QWxsKGVhY2gpCgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _vertexCoordinates = _vertexCoordinates_1(_self);
    return _collect_2(
      _edgeList_1(_self),
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _atAll_2(_vertexCoordinates, _each);
      }, ["each"]),
    );
  }, ["self"]),
], [
  ["edgeCount"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5mYWNlSW5kaWNlcy5jb2xsZWN0KHNpemUvMSkuc3VtIC8gMgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _solidus_2(_sum_1(_collect_2(_faceIndices_1(_self), _size_1)), 2n);
  }, ["self"]),
], [
  ["edgeLengths"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5lZGdlQ29vcmRpbmF0ZXMuY29sbGVjdCB7IDplYWNoIHwKCQkJZWFjaC5MaW5lLmFyY0xlbmd0aAoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _collect_2(
      _edgeCoordinates_1(_self),
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _arcLength_1(_Line_1(_each));
      }, ["each"]),
    );
  }, ["self"]),
], [
  ["edgeList"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGFuc3dlciA9IFtdOwoJCXNlbGYuZmFjZUluZGljZXMuZG8geyA6ZWFjaCB8CgkJCTEudG9EbyhlYWNoLnNpemUpIHsgOmkgfAoJCQkJYW5zd2VyLmFkZCEoCgkJCQkJWwoJCQkJCQllYWNoLmF0KGkpLAoJCQkJCQllYWNoLmF0V3JhcChpICsgMSkKCQkJCQldLnNvcnRCeSEoaXNMZXNzLzIpCgkJCQkpCgkJCX0KCQl9OwoJCWFuc3dlci5udWIKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _answer = [];
    _do_2(
      _faceIndices_1(_self),
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _toDo_3(
          1n,
          _size_1(_each),
          sl.annotateFunction(function (_i) {
            /* Statements */
            return _addInPlace_2(
              _answer,
              _sortByInPlace_2([
                _at_2(_each, _i),
                _atWrap_2(_each, _plusSign_2(_i, 1n)),
              ], _isLess_2),
            );
          }, ["i"]),
        );
      }, ["each"]),
    );
    return _nub_1(_answer);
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
  ["faceCount"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5mYWNlSW5kaWNlcy5zaXplCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _size_1(_faceIndices_1(_self));
  }, ["self"]),
], [
  ["faceDegreeCounts"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5mYWNlSW5kaWNlcy5jb2xsZWN0KHNpemUvMSkuY291bnRzCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _counts_1(_collect_2(_faceIndices_1(_self), _size_1));
  }, ["self"]),
], [
  ["graph"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGFuc3dlciA9IEdyYXBoKHNlbGYudmVydGV4TGlzdCwgc2VsZi5lZGdlTGlzdCk7CgkJYW5zd2VyLnZlcnRleENvb3JkaW5hdGVzIDo9IHNlbGYudmVydGV4Q29vcmRpbmF0ZXM7CgkJYW5zd2VyCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _answer = _Graph_2(_vertexList_1(_self), _edgeList_1(_self));
    _vertexCoordinatesMutateInPlace_2(_answer, _vertexCoordinates_1(_self));
    return _answer;
  }, ["self"]),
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
  "eyA6c2VsZiB8CgkJWzEgLi4gc2VsZi52ZXJ0ZXhDb3VudF0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _listRange_2(1n, _vertexCount_1(_self));
  }, ["self"]),
]]);
_declareType_6(
  "PolygonMesh",
  false,
  "PolygonMesh",
  ["@Object", "@Store", "@Equal", "@Geometry", "@PolygonMesh"],
  ["vertexCoordinates", "faceIndices"],
  "List",
);
_declareMethodList_3(["PolygonMesh"], "PolygonMesh", [[
  ["canonicalForm"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHYgPSBzZWxmLnZlcnRleENvb3JkaW5hdGVzOwoJCWxldCB3ID0gdi5udWIuc29ydEJ5IShwcmVjZWRlcy8yKTsKCQlQb2x5Z29uTWVzaCgKCQkJdywKCQkJc2VsZi5mYWNlSW5kaWNlcy5jb2xsZWN0IHsgOmVhY2ggfAoJCQkJZWFjaC5jb2xsZWN0IHsgOmkgfAoJCQkJCXcuaW5kZXhPZih2W2ldKQoJCQkJfS5sZXhpY29ncmFwaGljYWxseUxlYXN0Um90YXRpb24uZGVsZXRlQWRqYWNlbnREdXBsaWNhdGVzCgkJCX0ucmVqZWN0IHsgOmVhY2ggfAoJCQkJZWFjaC5zaXplIDw9IDIKCQkJfS5udWIuc29ydEJ5IShpc0xlc3MvMikKCQkpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _v = _vertexCoordinates_1(_self);
    let _w = _sortByInPlace_2(_nub_1(_v), _precedes_2);
    return _PolygonMesh_2(
      _w,
      _sortByInPlace_2(
        _nub_1(
          _reject_2(
            _collect_2(
              _faceIndices_1(_self),
              sl.annotateFunction(function (_each) {
                /* Statements */
                return _deleteAdjacentDuplicates_1(
                  _lexicographicallyLeastRotation_1(
                    _collect_2(
                      _each,
                      sl.annotateFunction(function (_i) {
                        /* Statements */
                        return _indexOf_2(_w, _at_2(_v, _i));
                      }, ["i"]),
                    ),
                  ),
                );
              }, ["each"]),
            ),
            sl.annotateFunction(function (_each) {
              /* Statements */
              return _lessThanSignEqualsSign_2(_size_1(_each), 2n);
            }, ["each"]),
          ),
        ),
        _isLess_2,
      ),
    );
  }, ["self"]),
], [
  ["svgFragment"],
  ["self", "options"],
  "eyA6c2VsZiA6b3B0aW9ucyB8CgkJbGV0IHZlcnRleENvb3JkaW5hdGVzID0gc2VsZi52ZXJ0ZXhDb29yZGluYXRlczsKCQlzZWxmLmZhY2VJbmRpY2VzLmNvbGxlY3QgeyA6ZWFjaCB8CgkJCSc8cG9seWdvbiBwb2ludHM9IiUiIC8+Jy5mb3JtYXQoCgkJCQlbCgkJCQkJc2VsZi52ZXJ0ZXhDb29yZGluYXRlcy5hdEFsbChlYWNoKS5hc1N2Z1BvaW50TGlzdChvcHRpb25zKQoJCQkJXQoJCQkpCgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _options) {
    /* Statements */
    let _vertexCoordinates = _vertexCoordinates_1(_self);
    return _collect_2(
      _faceIndices_1(_self),
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _format_2('<polygon points="%" />', [
          _asSvgPointList_2(
            _atAll_2(_vertexCoordinates_1(_self), _each),
            _options,
          ),
        ]);
      }, ["each"]),
    );
  }, ["self", "options"]),
]]);
_declareMethodList_3(["List"], "PolygonMesh", [[
  ["PolygonMesh"],
  ["vertexCoordinates", "faceIndices"],
  "eyA6dmVydGV4Q29vcmRpbmF0ZXMgOmZhY2VJbmRpY2VzIHwKCQl1bmNoZWNrZWRQb2x5Z29uTWVzaCh2ZXJ0ZXhDb29yZGluYXRlcywgZmFjZUluZGljZXMpCgl9",
  sl.annotateFunction(function (_vertexCoordinates, _faceIndices) {
    /* Statements */
    return _uncheckedPolygonMesh_2(_vertexCoordinates, _faceIndices);
  }, ["vertexCoordinates", "faceIndices"]),
]]);
_declareMethodList_3(["List"], "PolygonMesh", [[
  ["arrayMesh"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IFttLCBuXSA9IHNlbGYuc2hhcGU7CgkJbGV0IHZlcnRleExpc3QgPSBbXTsKCQlsZXQgZmFjZUxpc3QgPSBbXTsKCQlsZXQgemVyb0luZGV4ZWRDZWxsVmVydGljZXMgPSB7IDp4IDp5IHwKCQkJW1t4LCB5XSwgW3ggKyAxLCB5XSwgW3ggKyAxLCB5ICsgMV0sIFt4LCB5ICsgMV1dCgkJfTsKCQlsZXQgdmVydGV4SW5kZXggPSB7IDp2IHwKCQkJdmVydGV4TGlzdC5pbmRleE9mKHYpCgkJfTsKCQl7IDppIDpqIHwKCQkJc2VsZltpXVtqXS5pc05vblplcm8uaWZUcnVlIHsKCQkJCWxldCB2ID0gemVyb0luZGV4ZWRDZWxsVmVydGljZXMoaiAtIDEsIG0gLSBpKTsKCQkJCXZlcnRleExpc3QuYWRkQWxsSWZOb3RQcmVzZW50ISh2KTsKCQkJCWZhY2VMaXN0LmFkZCEodi5jb2xsZWN0KHZlcnRleEluZGV4LzEpKQoJCQl9CgkJfS50YWJsZSgxLnRvKG0pLCAxLnRvKG4pKTsKCQlBbm5vdGF0ZWRHZW9tZXRyeSgKCQkJUG9seWdvbk1lc2godmVydGV4TGlzdCwgZmFjZUxpc3QpLAoJCQkoCgkJCQlzdHJva2VDb2xvdXI6IDAuMjUuZ3JleUxldmVsKDAuMjUpLAoJCQkJZmlsbENvbG91cjogMC41LmdyZXlMZXZlbCgwLjUpCgkJCSkKCQkpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let __SplVar1 = _assertIsOfSize_2(_shape_1(_self), 2n);
    let _m = _at_2(__SplVar1, 1n);
    let _n = _at_2(__SplVar1, 2n);
    let _vertexList = [];
    let _faceList = [];
    let _zeroIndexedCellVertices_2 = sl.annotateFunction(function (_x, _y) {
      /* Statements */
      return [[_x, _y], [_plusSign_2(_x, 1n), _y], [
        _plusSign_2(_x, 1n),
        _plusSign_2(_y, 1n),
      ], [_x, _plusSign_2(_y, 1n)]];
    }, ["x", "y"]);
    sl.splArityCheck(
      _zeroIndexedCellVertices_2,
      2,
      "Initializer: _zeroIndexedCellVertices_2",
    );
    let _vertexIndex_1 = sl.annotateFunction(function (_v) {
      /* Statements */
      return _indexOf_2(_vertexList, _v);
    }, ["v"]);
    sl.splArityCheck(_vertexIndex_1, 1, "Initializer: _vertexIndex_1");
    _table_3(
      sl.annotateFunction(function (_i, _j) {
        /* Statements */
        return _ifTrue_2(
          _isNonZero_1(_at_2(_at_2(_self, _i), _j)),
          sl.annotateFunction(function () {
            /* Statements */
            let _v = _zeroIndexedCellVertices_2(
              _hyphenMinus_2(_j, 1n),
              _hyphenMinus_2(_m, _i),
            );
            _addAllIfNotPresentInPlace_2(_vertexList, _v);
            return _addInPlace_2(_faceList, _collect_2(_v, _vertexIndex_1));
          }, []),
        );
      }, ["i", "j"]),
      _to_2(1n, _m),
      _to_2(1n, _n),
    );
    return _AnnotatedGeometry_2(
      _PolygonMesh_2(_vertexList, _faceList),
      _Record_1([["strokeColour", _greyLevel_2(0.25, 0.25)], [
        "fillColour",
        _greyLevel_2(0.5, 0.5),
      ]]),
    );
  }, ["self"]),
]]);
_declareMethodList_3(["System"], "PolygonMesh", [[
  ["planarConvexPolytopeGraphCatalogue"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5yZXF1aXJlTGlicmFyeUl0ZW0oCgkJCSdQbGFuYXJDb252ZXhQb2x5dG9wZUdyYXBoQ2F0YWxvZ3VlJwoJCSkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _requireLibraryItem_2(_self, "PlanarConvexPolytopeGraphCatalogue");
  }, ["self"]),
], [
  ["planarGraphCatalogue"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jYWNoZWQoJ3BsYW5hckdyYXBoQ2F0YWxvZ3VlJykgewoJCQlbCgkJCQlzZWxmLnBsYW5hckNvbnZleFBvbHl0b3BlR3JhcGhDYXRhbG9ndWUsCgkJCQlzZWxmLnBsYW5hck5vbkhhbWlsdG9uaWFuR3JhcGhDYXRhbG9ndWUsCgkJCQlzZWxmLnBsYW5hclF1YWRyYW5ndWxhdGlvbnNDYXRhbG9ndWUsCgkJCQlzZWxmLnBsYW5hclJlZ3VsYXJHcmFwaENhdGFsb2d1ZQoJCQldLmRpY3Rpb25hcnlKb2luCgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _cached_3(
      _self,
      "planarGraphCatalogue",
      sl.annotateFunction(function () {
        /* Statements */
        return _dictionaryJoin_1([
          _planarConvexPolytopeGraphCatalogue_1(_self),
          _planarNonHamiltonianGraphCatalogue_1(_self),
          _planarQuadrangulationsCatalogue_1(_self),
          _planarRegularGraphCatalogue_1(_self),
        ]);
      }, []),
    );
  }, ["self"]),
], [
  ["planarNonHamiltonianGraphCatalogue"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5yZXF1aXJlTGlicmFyeUl0ZW0oCgkJCSdQbGFuYXJOb25IYW1pbHRvbmlhbkdyYXBoQ2F0YWxvZ3VlJwoJCSkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _requireLibraryItem_2(_self, "PlanarNonHamiltonianGraphCatalogue");
  }, ["self"]),
], [
  ["planarQuadrangulationsCatalogue"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5yZXF1aXJlTGlicmFyeUl0ZW0oCgkJCSdQbGFuYXJRdWFkcmFuZ3VsYXRpb25zQ2F0YWxvZ3VlJwoJCSkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _requireLibraryItem_2(_self, "PlanarQuadrangulationsCatalogue");
  }, ["self"]),
], [
  ["planarRegularGraphCatalogue"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5yZXF1aXJlTGlicmFyeUl0ZW0oCgkJCSdQbGFuYXJSZWd1bGFyR3JhcGhDYXRhbG9ndWUnCgkJKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _requireLibraryItem_2(_self, "PlanarRegularGraphCatalogue");
  }, ["self"]),
]]);
_addLibraryItem_2(
  _system,
  _recordToLibraryItem_1(
    _Record_1([
      ["name", "PlanarRegularGraphCatalogue"],
      ["category", "Geometry/Graph"],
      [
        "url",
        "https://rohandrape.net/sw/hsc3-data/data/geometry/planar/PlanarRegularGraphCatalogue.json",
      ],
      ["mimeType", "application/json"],
      [
        "parser",
        sl.annotateFunction(function (_libraryItem) {
          /* Statements */
          return _collect_2(
            _libraryItem,
            sl.annotateFunction(function (_each) {
              /* Statements */
              return _PolygonMesh_2(
                _at_2(_each, "vertexCoordinates"),
                _plusSign_2(_L_1(_at_2(_each, "faceIndices")), 1n),
              );
            }, ["each"]),
          );
        }, ["libraryItem"]),
      ],
    ]),
  ),
);
_addLibraryItem_2(
  _system,
  _recordToLibraryItem_1(
    _Record_1([
      ["name", "PlanarNonHamiltonianGraphCatalogue"],
      ["category", "Geometry/Graph"],
      [
        "url",
        "https://rohandrape.net/sw/hsc3-data/data/geometry/planar/PlanarNonHamiltonianGraphCatalogue.json",
      ],
      ["mimeType", "application/json"],
      [
        "parser",
        sl.annotateFunction(function (_libraryItem) {
          /* Statements */
          return _collect_2(
            _libraryItem,
            sl.annotateFunction(function (_each) {
              /* Statements */
              return _PolygonMesh_2(
                _at_2(_each, "vertexCoordinates"),
                _plusSign_2(_L_1(_at_2(_each, "faceIndices")), 1n),
              );
            }, ["each"]),
          );
        }, ["libraryItem"]),
      ],
    ]),
  ),
);
_addLibraryItem_2(
  _system,
  _recordToLibraryItem_1(
    _Record_1([
      ["name", "PlanarConvexPolytopeGraphCatalogue"],
      ["category", "Geometry/Graph"],
      [
        "url",
        "https://rohandrape.net/sw/hsc3-data/data/geometry/planar/PlanarConvexPolytopeGraphCatalogue.json",
      ],
      ["mimeType", "application/json"],
      [
        "parser",
        sl.annotateFunction(function (_libraryItem) {
          /* Statements */
          return _collect_2(
            _libraryItem,
            sl.annotateFunction(function (_each) {
              /* Statements */
              return _PolygonMesh_2(
                _at_2(_each, "vertexCoordinates"),
                _plusSign_2(_L_1(_at_2(_each, "faceIndices")), 1n),
              );
            }, ["each"]),
          );
        }, ["libraryItem"]),
      ],
    ]),
  ),
);
_addLibraryItem_2(
  _system,
  _recordToLibraryItem_1(
    _Record_1([
      ["name", "PlanarQuadrangulationsCatalogue"],
      ["category", "Geometry/Graph"],
      [
        "url",
        "https://rohandrape.net/sw/hsc3-data/data/geometry/planar/PlanarQuadrangulationsCatalogue.json",
      ],
      ["mimeType", "application/json"],
      [
        "parser",
        sl.annotateFunction(function (_libraryItem) {
          /* Statements */
          return _collect_2(
            _libraryItem,
            sl.annotateFunction(function (_each) {
              /* Statements */
              return _PolygonMesh_2(
                _at_2(_each, "vertexCoordinates"),
                _plusSign_2(_L_1(_at_2(_each, "faceIndices")), 1n),
              );
            }, ["each"]),
          );
        }, ["libraryItem"]),
      ],
    ]),
  ),
);
