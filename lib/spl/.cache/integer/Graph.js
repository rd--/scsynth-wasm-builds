/*  Requires: Function Integer LibraryItem List RandomNumberGnerator Range String System  */

_declareTrait_2("@Graph", "Graph");
_declareMethodList_3(["@Graph"], "Graph", [[
  ["GeometryCollection"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHZlcnRleENvb3JkaW5hdGVzID0gc2VsZi52ZXJ0ZXhDb29yZGluYXRlczsKCQlsZXQgZ2VvbWV0cmllcyA9IFtQb2ludENsb3VkKHZlcnRleENvb3JkaW5hdGVzKV07CgkJc2VsZi5lZGdlTGlzdC5kbyB7IDplYWNoIHwKCQkJbGV0IFtpLCBqXSA9IGVhY2g7CgkJCWdlb21ldHJpZXMuYWRkISgKCQkJCUxpbmVTZWdtZW50KAoJCQkJCXZlcnRleENvb3JkaW5hdGVzW2ldLAoJCQkJCXZlcnRleENvb3JkaW5hdGVzW2pdCgkJCQkpCgkJCSkKCQl9OwoJCUdlb21ldHJ5Q29sbGVjdGlvbihnZW9tZXRyaWVzKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _vertexCoordinates = _vertexCoordinates_1(_self);
    let _geometries = [_PointCloud_1(_vertexCoordinates)];
    _do_2(
      _edgeList_1(_self),
      sl.annotateFunction(function (_each) {
        /* Statements */
        let __SplVar1 = _assertIsOfSize_2(_each, 2n);
        let _i = _at_2(__SplVar1, 1n);
        let _j = _at_2(__SplVar1, 2n);
        return _addInPlace_2(
          _geometries,
          _LineSegment_2(
            _at_2(_vertexCoordinates, _i),
            _at_2(_vertexCoordinates, _j),
          ),
        );
      }, ["each"]),
    );
    return _GeometryCollection_1(_geometries);
  }, ["self"]),
], [
  ["LineDrawing"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5HZW9tZXRyeUNvbGxlY3Rpb24uTGluZURyYXdpbmcKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _LineDrawing_1(_GeometryCollection_1(_self));
  }, ["self"]),
], [
  ["PerspectiveDrawing"],
  ["self", "projection"],
  "eyA6c2VsZiA6cHJvamVjdGlvbiB8CgkJc2VsZi5HZW9tZXRyeUNvbGxlY3Rpb24uUGVyc3BlY3RpdmVEcmF3aW5nKHByb2plY3Rpb24pCgl9",
  sl.annotateFunction(function (_self, _projection) {
    /* Statements */
    return _PerspectiveDrawing_2(_GeometryCollection_1(_self), _projection);
  }, ["self", "projection"]),
], [
  ["PerspectiveDrawing"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5HZW9tZXRyeUNvbGxlY3Rpb24uUGVyc3BlY3RpdmVEcmF3aW5nCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _PerspectiveDrawing_1(_GeometryCollection_1(_self));
  }, ["self"]),
], [
  ["adjacencyList"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi52ZXJ0ZXhMaXN0LmNvbGxlY3QgeyA6ZWFjaCB8CgkJCXNlbGYuYWRqYWNlbmN5TGlzdChlYWNoKQoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _collect_2(
      _vertexList_1(_self),
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _adjacencyList_2(_self, _each);
      }, ["each"]),
    );
  }, ["self"]),
], [
  ["adjacencyList"],
  ["self", "vertex"],
  "eyA6c2VsZiA6dmVydGV4IHwKCQlsZXQgYW5zd2VyID0gW107CgkJc2VsZi5lZGdlTGlzdC5kbyB7IDplYWNoIHwKCQkJKGVhY2hbMV0gPSB2ZXJ0ZXgpLmlmVHJ1ZSB7CgkJCQlhbnN3ZXIuYWRkIShlYWNoWzJdKQoJCQl9OwoJCQkoZWFjaFsyXSA9IHZlcnRleCkuaWZUcnVlIHsKCQkJCWFuc3dlci5hZGQhKGVhY2hbMV0pCgkJCX0KCQl9OwoJCWFuc3dlcgoJfQ==",
  sl.annotateFunction(function (_self, _vertex) {
    /* Statements */
    let _answer = [];
    _do_2(
      _edgeList_1(_self),
      sl.annotateFunction(function (_each) {
        /* Statements */
        _ifTrue_2(
          _equalsSign_2(_at_2(_each, 1n), _vertex),
          sl.annotateFunction(function () {
            /* Statements */
            return _addInPlace_2(_answer, _at_2(_each, 2n));
          }, []),
        );
        return _ifTrue_2(
          _equalsSign_2(_at_2(_each, 2n), _vertex),
          sl.annotateFunction(function () {
            /* Statements */
            return _addInPlace_2(_answer, _at_2(_each, 1n));
          }, []),
        );
      }, ["each"]),
    );
    return _answer;
  }, ["self", "vertex"]),
], [
  ["adjacencyMatrix"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHYgPSBzZWxmLnZlcnRleExpc3Q7CgkJeyA6aSA6aiB8CgkJCXNlbGYuZWRnZUxpc3QuY291bnQgeyA6ZWFjaCB8CgkJCQllYWNoLm1hdGNoZXNFZGdlKGkgLS0+IGopCgkJCX0KCQl9LnRhYmxlKHYsIHYpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _v = _vertexList_1(_self);
    return _table_3(
      sl.annotateFunction(function (_i, _j) {
        /* Statements */
        return _count_2(
          _edgeList_1(_self),
          sl.annotateFunction(function (_each) {
            /* Statements */
            return _matchesEdge_2(
              _each,
              _hyphenMinusHyphenMinusGreaterThanSign_2(_i, _j),
            );
          }, ["each"]),
        );
      }, ["i", "j"]),
      _v,
      _v,
    );
  }, ["self"]),
], [
  ["circularGraphPlot"],
  ["self", "options"],
  "eyA6c2VsZiA6b3B0aW9ucyB8CgkJbGV0IGsgPSBzZWxmLnZlcnRleENvdW50OwoJCWxldCBvcmRlcmluZyA9IG9wdGlvbnMuYXRJZkFic2VudCgnb3JkZXJpbmcnKSB7IFsxIC4uIGtdIH07CgkJbGV0IHJhZGl1cyA9IG9wdGlvbnMuYXRJZkFic2VudCgncmFkaXVzJykgeyAxIH07CgkJbGV0IGRyYXdDaXJjbGUgPSBvcHRpb25zLmF0SWZBYnNlbnQoJ2RyYXdDaXJjbGUnKSB7IGZhbHNlIH07CgkJbGV0IHAgPSBrLmNpcmNsZVBvaW50cyhbMCAwXSwgcmFkaXVzLCAwKTsKCQlsZXQgZSA9IHNlbGYuZWRnZUxpc3QuY29sbGVjdCB7IDplYWNoIHwKCQkJTGluZShwLmF0QWxsKG9yZGVyaW5nLmF0QWxsKGVhY2gudmVydGV4TGlzdCkpKQoJCX07CgkJWwoJCQlwLlBvaW50Q2xvdWQsCgkJCWUsCgkJCWRyYXdDaXJjbGUuaWYgeyBDaXJjbGUoWzAgMF0sIHJhZGl1cykgfSB7IFtdIH0KCQldLkxpbmVEcmF3aW5nCgl9",
  sl.annotateFunction(function (_self, _options) {
    /* Statements */
    let _k = _vertexCount_1(_self);
    let _ordering = _atIfAbsent_3(
      _options,
      "ordering",
      sl.annotateFunction(function () {
        /* Statements */
        return _listRange_2(1n, _k);
      }, []),
    );
    let _radius = _atIfAbsent_3(
      _options,
      "radius",
      sl.annotateFunction(function () {
        /* Statements */
        return 1n;
      }, []),
    );
    let _drawCircle = _atIfAbsent_3(
      _options,
      "drawCircle",
      sl.annotateFunction(function () {
        /* Statements */
        return false;
      }, []),
    );
    let _p = _circlePoints_4(_k, [0n, 0n], _radius, 0n);
    let _e = _collect_2(
      _edgeList_1(_self),
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _Line_1(_atAll_2(_p, _atAll_2(_ordering, _vertexList_1(_each))));
      }, ["each"]),
    );
    return _LineDrawing_1([
      _PointCloud_1(_p),
      _e,
      _if_3(
        _drawCircle,
        sl.annotateFunction(function () {
          /* Statements */
          return _Circle_2([0n, 0n], _radius);
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          return [];
        }, []),
      ),
    ]);
  }, ["self", "options"]),
], [
  ["circularGraphPlot"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jaXJjdWxhckdyYXBoUGxvdCgKCQkJUmVjb3JkKCkKCQkpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _circularGraphPlot_2(_self, _Record_0());
  }, ["self"]),
], [
  ["complement"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5ncmFwaENvbXBsZW1lbnQKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _graphComplement_1(_self);
  }, ["self"]),
], [
  ["connectionMatrix"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHYgPSBzZWxmLnZlcnRleExpc3Q7CgkJeyA6aSA6aiB8CgkJCXNlbGYuaW5jbHVkZXNFZGdlKGkgLS0+IGopLmJvb2xlCgkJfS50YWJsZSh2LCB2KQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _v = _vertexList_1(_self);
    return _table_3(
      sl.annotateFunction(function (_i, _j) {
        /* Statements */
        return _boole_1(
          _includesEdge_2(
            _self,
            _hyphenMinusHyphenMinusGreaterThanSign_2(_i, _j),
          ),
        );
      }, ["i", "j"]),
      _v,
      _v,
    );
  }, ["self"]),
], [
  ["degreeSequence"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi52ZXJ0ZXhEZWdyZWUuc29ydEJ5IShpc0dyZWF0ZXIvMikKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _sortByInPlace_2(_vertexDegree_1(_self), _isGreater_2);
  }, ["self"]),
], [
  ["dijkstrasAlgorithm"],
  ["g", "s", "t"],
  "eyA6ZyA6cyA6dCB8CgkJbGV0IGsgPSBnLnZlcnRleENvdW50OwoJCWxldCB3ID0gZy5lZGdlV2VpZ2h0czsKCQlsZXQgZSA9IGcuZWRnZUxpc3Q7CgkJbGV0IHEgPSBQcmlvcml0eVF1ZXVlKCk7CgkJbGV0IGQgPSBMaXN0KGssIEluZmluaXR5KTsKCQlsZXQgcCA9IExpc3QoaywgbmlsKTsKCQlkW3NdIDo9IDA7CgkJcFtzXSA6PSBuaWw7CgkJcS5wdXNoV2l0aFByaW9yaXR5IShzLCAwKTsKCQl7IHEuaXNFbXB0eSB9LndoaWxlRmFsc2UgewoJCQlsZXQgdSA9IHEucG9wITsKCQkJKHUgPSB0KS5pZiB7CgkJCQlxLnJlbW92ZUFsbCEKCQkJfSB7CgkJCQlnLnZlcnRleE91dE5laWdoYm91cnModSkuZG8geyA6diB8CgkJCQkJbGV0IHV2ID0gdSAtLT4gdjsKCQkJCQlsZXQgaSA9IGUuZGV0ZWN0SW5kZXggeyA6ZWFjaCB8CgkJCQkJCWVhY2gubWF0Y2hlc0VkZ2UodXYpCgkJCQkJfTsKCQkJCQlsZXQgYSA9IGRbdV0gKyB3W2ldOwoJCQkJCShhIDwgZFt2XSkuaWZUcnVlIHsKCQkJCQkJcFt2XSA6PSB1OwoJCQkJCQlkW3ZdIDo9IGE7CgkJCQkJCXEucHVzaFdpdGhQcmlvcml0eSEodiwgYSkKCQkJCQl9CgkJCQl9CgkJCX0KCQl9OwoJCVtkLCBwXQoJfQ==",
  sl.annotateFunction(function (_g, _s, _t) {
    /* Statements */
    let _k = _vertexCount_1(_g);
    let _w = _edgeWeights_1(_g);
    let _e = _edgeList_1(_g);
    let _q = _PriorityQueue_0();
    let _d = _List_2(_k, Infinity);
    let _p = _List_2(_k, null);
    _putInPlace_3(_d, _s, 0n);
    _putInPlace_3(_p, _s, null);
    _pushWithPriorityInPlace_3(_q, _s, 0n);
    _whileFalse_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _isEmpty_1(_q);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _u = _popInPlace_1(_q);
        return _if_3(
          _equalsSign_2(_u, _t),
          sl.annotateFunction(function () {
            /* Statements */
            return _removeAllInPlace_1(_q);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _do_2(
              _vertexOutNeighbours_2(_g, _u),
              sl.annotateFunction(function (_v) {
                /* Statements */
                let _uv = _hyphenMinusHyphenMinusGreaterThanSign_2(_u, _v);
                let _i = _detectIndex_2(
                  _e,
                  sl.annotateFunction(function (_each) {
                    /* Statements */
                    return _matchesEdge_2(_each, _uv);
                  }, ["each"]),
                );
                let _a = _plusSign_2(_at_2(_d, _u), _at_2(_w, _i));
                return _ifTrue_2(
                  _lessThanSign_2(_a, _at_2(_d, _v)),
                  sl.annotateFunction(function () {
                    /* Statements */
                    _putInPlace_3(_p, _v, _u);
                    _putInPlace_3(_d, _v, _a);
                    return _pushWithPriorityInPlace_3(_q, _v, _a);
                  }, []),
                );
              }, ["v"]),
            );
          }, []),
        );
      }, []),
    );
    return [_d, _p];
  }, ["g", "s", "t"]),
], [
  ["dijkstrasAlgorithm"],
  ["g", "s"],
  "eyA6ZyA6cyB8CgkJZy5kaWprc3RyYXNBbGdvcml0aG0ocywgbmlsKQoJfQ==",
  sl.annotateFunction(function (_g, _s) {
    /* Statements */
    return _dijkstrasAlgorithm_3(_g, _s, null);
  }, ["g", "s"]),
], [
  ["dotGraphLanguage"],
  ["self", "options"],
  "eyA6c2VsZiA6b3B0aW9ucyB8CgkJbGV0IGlzTWl4ZWQgPSBzZWxmLmlzTWl4ZWQ7CgkJbGV0IGdyYXBoVHlwZSA9IHNlbGYuaXNVbmRpcmVjdGVkLmlmIHsgJ2dyYXBoJyB9IHsgJ2RpZ3JhcGgnIH07CgkJbGV0IGJlZ2luID0gWwoJCQknJSB7Jy5mb3JtYXQoW2dyYXBoVHlwZV0pLAoJCQknZ3JhcGggW2xheW91dD0iJSJdOycuZm9ybWF0KFtvcHRpb25zWydtZXRob2QnXV0pCgkJXTsKCQlsZXQgdmVydGV4TGFiZWxzID0gc2VsZi5oYXNWZXJ0ZXhMYWJlbHMuaWYgewoJCQlzZWxmLnZlcnRleExhYmVscwoJCX0gewoJCQluaWwKCQl9OwoJCWxldCBhdHRyaWJ1dGVUZXh0ID0gWwoJCQknZ3JhcGggW3NpemU9IjEuMjE0LDAuNzUiLGJnY29sb3I9InRyYW5zcGFyZW50Il07JywKCQkJJ25vZGUgW3NoYXBlPSIlIl07Jy5mb3JtYXQoCgkJCQlbc2VsZi5oYXNWZXJ0ZXhMYWJlbHMuaWYgeyAnYm94JyB9IHsgJ3BvaW50JyB9XQoJCQkpLAoJCQknZWRnZSBbcGVud2lkdGg9IjAuNzUiLGFycm93c2l6ZT0iMC41Il07JwoJCV07CgkJbGV0IG5vZGVUZXh0ID0gc2VsZi5oYXNWZXJ0ZXhMYWJlbHMuaWYgewoJCQlzZWxmLnZlcnRleExpc3QuY29sbGVjdCB7IDplYWNoIHwKCQkJCWxldCBsYWJlbCA9IHZlcnRleExhYmVsc1tlYWNoXTsKCQkJCWxhYmVsLmlmTmlsIHsKCQkJCQknJSBbc2hhcGU9InBvaW50Il07Jy5mb3JtYXQoW2VhY2hdKQoJCQkJfSB7CgkJCQkJJyUgW2xhYmVsPSIlIixzaGFwZT0iYm94Iix3aWR0aD0iMCIsaGVpZ2h0PSIwIl07Jy5mb3JtYXQoCgkJCQkJCVtlYWNoLCBsYWJlbC5pZk5pbCB7ICcnIH0geyBsYWJlbCB9XQoJCQkJCSkKCQkJCX0KCQkJfQoJCX0gewoJCQlbJy8qIGltcGxpY2l0IG5vZGVzICovJ10KCQl9OwoJCWxldCBlZGdlVGV4dCA9IHNlbGYuZWRnZUxpc3QuY29sbGVjdCB7IDplYWNoIHwKCQkJZWFjaC5mb3JEb3QoaXNNaXhlZCkKCQl9OwoJCWxldCBlbmQgPSBbJ30nXTsKCQlbCgkJCWJlZ2luLAoJCQlhdHRyaWJ1dGVUZXh0LAoJCQlub2RlVGV4dCwKCQkJZWRnZVRleHQsCgkJCWVuZAoJCV0uY2F0ZW5hdGUudW5saW5lcwoJfQ==",
  sl.annotateFunction(function (_self, _options) {
    /* Statements */
    let _isMixed = _isMixed_1(_self);
    let _graphType = _if_3(
      _isUndirected_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return "graph";
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return "digraph";
      }, []),
    );
    let _begin = [
      _format_2("% {", [_graphType]),
      _format_2('graph [layout="%"];', [_at_2(_options, "method")]),
    ];
    let _vertexLabels = _if_3(
      _hasVertexLabels_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _vertexLabels_1(_self);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return null;
      }, []),
    );
    let _attributeText = [
      'graph [size="1.214,0.75",bgcolor="transparent"];',
      _format_2('node [shape="%"];', [
        _if_3(
          _hasVertexLabels_1(_self),
          sl.annotateFunction(function () {
            /* Statements */
            return "box";
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return "point";
          }, []),
        ),
      ]),
      'edge [penwidth="0.75",arrowsize="0.5"];',
    ];
    let _nodeText = _if_3(
      _hasVertexLabels_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _collect_2(
          _vertexList_1(_self),
          sl.annotateFunction(function (_each) {
            /* Statements */
            let _label = _at_2(_vertexLabels, _each);
            return _ifNil_3(
              _label,
              sl.annotateFunction(function () {
                /* Statements */
                return _format_2('% [shape="point"];', [_each]);
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                return _format_2(
                  '% [label="%",shape="box",width="0",height="0"];',
                  [
                    _each,
                    _ifNil_3(
                      _label,
                      sl.annotateFunction(function () {
                        /* Statements */
                        return "";
                      }, []),
                      sl.annotateFunction(function () {
                        /* Statements */
                        return _label;
                      }, []),
                    ),
                  ],
                );
              }, []),
            );
          }, ["each"]),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return ["/* implicit nodes */"];
      }, []),
    );
    let _edgeText = _collect_2(
      _edgeList_1(_self),
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _forDot_2(_each, _isMixed);
      }, ["each"]),
    );
    let _end = ["}"];
    return _unlines_1(
      _catenate_1([_begin, _attributeText, _nodeText, _edgeText, _end]),
    );
  }, ["self", "options"]),
], [
  ["dotGraphLanguage"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5kb3RHcmFwaExhbmd1YWdlKAoJCQkoCgkJCQltZXRob2Q6IHNlbGYuaXNVbmRpcmVjdGVkLmlmIHsgJ25lYXRvJyB9IHsgJ2RvdCcgfQoJCQkpCgkJKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _dotGraphLanguage_2(
      _self,
      _Record_1([[
        "method",
        _if_3(
          _isUndirected_1(_self),
          sl.annotateFunction(function () {
            /* Statements */
            return "neato";
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return "dot";
          }, []),
        ),
      ]]),
    );
  }, ["self"]),
], [
  ["drawing"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5MaW5lRHJhd2luZy5kcmF3aW5nCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _drawing_1(_LineDrawing_1(_self));
  }, ["self"]),
], [
  ["edgeCount"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5lZGdlTGlzdC5zaXplCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _size_1(_edgeList_1(_self));
  }, ["self"]),
], [
  ["edgeIndex"],
  ["self", "edge"],
  "eyA6c2VsZiA6ZWRnZSB8CgkJc2VsZi5lZGdlTGlzdC5kZXRlY3RJbmRleCB7IDplYWNoIHwKCQkJZWFjaC5tYXRjaGVzRWRnZShlZGdlKQoJCX0KCX0=",
  sl.annotateFunction(function (_self, _edge) {
    /* Statements */
    return _detectIndex_2(
      _edgeList_1(_self),
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _matchesEdge_2(_each, _edge);
      }, ["each"]),
    );
  }, ["self", "edge"]),
], [
  ["findShortestPath"],
  ["g", "s", "t"],
  "eyA6ZyA6cyA6dCB8CgkJbGV0IGFuc3dlciA9IFtdOwoJCWxldCBbZCwgcF0gPSBnLmRpamtzdHJhc0FsZ29yaXRobShzLCB0KTsKCQlsZXQgdSA9IHQ7CgkJKCBwW3VdICE9IG5pbCB8IHsgdSA9IHMgfSApLmlmVHJ1ZSB7CgkJCXsgdSAhPSBuaWwgfS53aGlsZVRydWUgewoJCQkJYW5zd2VyLmFkZEZpcnN0ISh1KTsKCQkJCXUgOj0gcFt1XQoJCQl9CgkJfTsKCQlhbnN3ZXIKCX0=",
  sl.annotateFunction(function (_g, _s, _t) {
    /* Statements */
    let _answer = [];
    let __SplVar2 = _assertIsOfSize_2(_dijkstrasAlgorithm_3(_g, _s, _t), 2n);
    let _d = _at_2(__SplVar2, 1n);
    let _p = _at_2(__SplVar2, 2n);
    let _u = _t;
    _ifTrue_2(
      _verticalLine_2(
        _exclamationMarkEqualsSign_2(_at_2(_p, _u), null),
        sl.annotateFunction(function () {
          /* Statements */
          return _equalsSign_2(_u, _s);
        }, []),
      ),
      sl.annotateFunction(function () {
        /* Statements */
        return _whileTrue_2(
          sl.annotateFunction(function () {
            /* Statements */
            return _exclamationMarkEqualsSign_2(_u, null);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            _addFirstInPlace_2(_answer, _u);
            return _u = _at_2(_p, _u);
          }, []),
        );
      }, []),
    );
    return _answer;
  }, ["g", "s", "t"]),
], [
  ["findShortestTour"],
  ["g"],
  "eyA6ZyB8CgkJZy5ncmFwaERpc3RhbmNlTWF0cml4LmhlbGRLYXJwQWxnb3JpdGhtCgl9",
  sl.annotateFunction(function (_g) {
    /* Statements */
    return _heldKarpAlgorithm_1(_graphDistanceMatrix_1(_g));
  }, ["g"]),
], [
  ["graphComplement"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IG0gPSBzZWxmLmFkamFjZW5jeU1hdHJpeDsKCQkoMUwgLSBtLnNpemUuaWRlbnRpdHlNYXRyaXggLSBtKS5hZGphY2VuY3lHcmFwaAoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _m = _adjacencyMatrix_1(_self);
    return _adjacencyGraph_1(
      _hyphenMinus_2(_hyphenMinus_2(1n, _identityMatrix_1(_size_1(_m))), _m),
    );
  }, ["self"]),
], [
  ["graphDistance"],
  ["g", "s", "t"],
  "eyA6ZyA6cyA6dCB8CgkJbGV0IFtkLCBwXSA9IGcuZGlqa3N0cmFzQWxnb3JpdGhtKHMsIHQpOwoJCWRbdF0KCX0=",
  sl.annotateFunction(function (_g, _s, _t) {
    /* Statements */
    let __SplVar3 = _assertIsOfSize_2(_dijkstrasAlgorithm_3(_g, _s, _t), 2n);
    let _d = _at_2(__SplVar3, 1n);
    let _p = _at_2(__SplVar3, 2n);
    return _at_2(_d, _t);
  }, ["g", "s", "t"]),
], [
  ["graphDistanceMatrix"],
  ["g"],
  "eyA6ZyB8CgkJbGV0IG4gPSBnLnZlcnRleENvdW50OwoJCWxldCBtID0gW107CgkJMS50b0RvKG4pIHsgOmkgfAoJCQlsZXQgW2QsIHBdID0gZy5kaWprc3RyYXNBbGdvcml0aG0oaSk7CgkJCW0uYWRkIShkKQoJCX07CgkJbQoJfQ==",
  sl.annotateFunction(function (_g) {
    /* Statements */
    let _n = _vertexCount_1(_g);
    let _m = [];
    _toDo_3(
      1n,
      _n,
      sl.annotateFunction(function (_i) {
        /* Statements */
        let __SplVar4 = _assertIsOfSize_2(_dijkstrasAlgorithm_2(_g, _i), 2n);
        let _d = _at_2(__SplVar4, 1n);
        let _p = _at_2(__SplVar4, 2n);
        return _addInPlace_2(_m, _d);
      }, ["i"]),
    );
    return _m;
  }, ["g"]),
], [
  ["graphPlot"],
  ["self"],
  "eyA6c2VsZiB8CgkJW3NlbGZdLlBsb3QoJ2dyYXBoJywgKG1ldGhvZDogJ25lYXRvJykpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _Plot_3([_self], "graph", _Record_1([["method", "neato"]]));
  }, ["self"]),
], [
  ["graphProduct"],
  ["g1", "g2", "kind"],
  "eyA6ZzEgOmcyIDpraW5kIHwKCQlsZXQgY2FydGVzaWFuUHJlZGljYXRlID0geyA6dTEgOnUyIDp2MSA6djIgfAoJCQkoCgkJCQkodTEgPSB2MSkgJiB7CgkJCQkJZzIuaW5jbHVkZXNFZGdlKHUyIC0tLSB2MikKCQkJCX0KCQkJKSB8IHsKCQkJCSgKCQkJCQkodTIgPSB2MikgJiB7CgkJCQkJCWcxLmluY2x1ZGVzRWRnZSh1MSAtLS0gdjEpCgkJCQkJfQoJCQkJKQoJCQl9CgkJfTsKCQlsZXQgbm9ybWFsUHJlZGljYXRlID0geyA6dTEgOnUyIDp2MSA6djIgfAoJCQljYXJ0ZXNpYW5QcmVkaWNhdGUodTEsIHUyLCB2MSwgdjIpIHwgewoJCQkJZzIuaW5jbHVkZXNFZGdlKHUyIC0tLSB2MikgJiB7CgkJCQkJZzEuaW5jbHVkZXNFZGdlKHUxIC0tLSB2MSkKCQkJCX0KCQkJfQoJCX07CgkJbGV0IHYgPSBjYXJ0ZXNpYW5Qcm9kdWN0KGcxLnZlcnRleExpc3QsIGcyLnZlcnRleExpc3QpOwoJCWxldCBwcmVkaWNhdGUvNCA9IGtpbmQuY2FzZU9mKAoJCQlbCgkJCQknQ2FydGVzaWFuJyAtPiB7IGNhcnRlc2lhblByZWRpY2F0ZS80IH0sCgkJCQknTm9ybWFsJyAtPiB7IG5vcm1hbFByZWRpY2F0ZS80IH0KCQkJXQoJCSkgewoJCQlraW5kLmVycm9yKCdHcmFwaD4+Z3JhcGhQcm9kdWN0JykKCQl9OwoJCWxldCBlID0gW107CgkJbGV0IGsgPSB2LnNpemU7CgkJMS50b0RvKGsgLSAxKSB7IDppIHwKCQkJbGV0IFt1MSwgdTJdID0gdltpXTsKCQkJKGkgKyAxKS50b0RvKGspIHsgOmogfAoJCQkJbGV0IFt2MSwgdjJdID0gdltqXTsKCQkJCXByZWRpY2F0ZSh1MSwgdTIsIHYxLCB2MikuaWZUcnVlIHsKCQkJCQllLmFkZCEoaSAtLS0gaikKCQkJCX0KCQkJfQoJCX07CgkJR3JhcGgoWzEgLi4ga10sIGUpCgl9",
  sl.annotateFunction(function (_g1, _g2, _kind) {
    /* Statements */
    let _cartesianPredicate_4 = sl.annotateFunction(
      function (_u1, _u2, _v1, _v2) {
        /* Statements */
        return _verticalLine_2(
          _ampersand_2(
            _equalsSign_2(_u1, _v1),
            sl.annotateFunction(function () {
              /* Statements */
              return _includesEdge_2(
                _g2,
                _hyphenMinusHyphenMinusHyphenMinus_2(_u2, _v2),
              );
            }, []),
          ),
          sl.annotateFunction(function () {
            /* Statements */
            return (_ampersand_2(
              _equalsSign_2(_u2, _v2),
              sl.annotateFunction(function () {
                /* Statements */
                return _includesEdge_2(
                  _g1,
                  _hyphenMinusHyphenMinusHyphenMinus_2(_u1, _v1),
                );
              }, []),
            ));
          }, []),
        );
      },
      ["u1", "u2", "v1", "v2"],
    );
    sl.splArityCheck(
      _cartesianPredicate_4,
      4,
      "Initializer: _cartesianPredicate_4",
    );
    let _normalPredicate_4 = sl.annotateFunction(function (_u1, _u2, _v1, _v2) {
      /* Statements */
      return _verticalLine_2(
        _cartesianPredicate_4(_u1, _u2, _v1, _v2),
        sl.annotateFunction(function () {
          /* Statements */
          return _ampersand_2(
            _includesEdge_2(
              _g2,
              _hyphenMinusHyphenMinusHyphenMinus_2(_u2, _v2),
            ),
            sl.annotateFunction(function () {
              /* Statements */
              return _includesEdge_2(
                _g1,
                _hyphenMinusHyphenMinusHyphenMinus_2(_u1, _v1),
              );
            }, []),
          );
        }, []),
      );
    }, ["u1", "u2", "v1", "v2"]);
    sl.splArityCheck(_normalPredicate_4, 4, "Initializer: _normalPredicate_4");
    let _v = _cartesianProduct_2(_vertexList_1(_g1), _vertexList_1(_g2));
    let _predicate_4 = _caseOf_3(
      _kind,
      [
        _hyphenMinusGreaterThanSign_2(
          "Cartesian",
          sl.annotateFunction(function () {
            /* Statements */
            return _cartesianPredicate_4;
          }, []),
        ),
        _hyphenMinusGreaterThanSign_2(
          "Normal",
          sl.annotateFunction(function () {
            /* Statements */
            return _normalPredicate_4;
          }, []),
        ),
      ],
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_kind, "Graph>>graphProduct");
      }, []),
    );
    sl.splArityCheck(_predicate_4, 4, "Initializer: _predicate_4");
    let _e = [];
    let _k = _size_1(_v);
    _toDo_3(
      1n,
      _hyphenMinus_2(_k, 1n),
      sl.annotateFunction(function (_i) {
        /* Statements */
        let __SplVar5 = _assertIsOfSize_2(_at_2(_v, _i), 2n);
        let _u1 = _at_2(__SplVar5, 1n);
        let _u2 = _at_2(__SplVar5, 2n);
        return _toDo_3(
          _plusSign_2(_i, 1n),
          _k,
          sl.annotateFunction(function (_j) {
            /* Statements */
            let __SplVar6 = _assertIsOfSize_2(_at_2(_v, _j), 2n);
            let _v1 = _at_2(__SplVar6, 1n);
            let _v2 = _at_2(__SplVar6, 2n);
            return _ifTrue_2(
              _predicate_4(_u1, _u2, _v1, _v2),
              sl.annotateFunction(function () {
                /* Statements */
                return _addInPlace_2(
                  _e,
                  _hyphenMinusHyphenMinusHyphenMinus_2(_i, _j),
                );
              }, []),
            );
          }, ["j"]),
        );
      }, ["i"]),
    );
    return _Graph_2(_listRange_2(1n, _k), _e);
  }, ["g1", "g2", "kind"]),
], [
  ["graphProduct"],
  ["g1", "g2"],
  "eyA6ZzEgOmcyIHwKCQlncmFwaFByb2R1Y3QoZzEsIGcyLCAnQ2FydGVzaWFuJykKCX0=",
  sl.annotateFunction(function (_g1, _g2) {
    /* Statements */
    return _graphProduct_3(_g1, _g2, "Cartesian");
  }, ["g1", "g2"]),
], [
  ["graphSum"],
  ["self", "aGraph"],
  "eyA6c2VsZiA6YUdyYXBoIHwKCQkoc2VsZi52ZXJ0ZXhDb3VudCA9IGFHcmFwaC52ZXJ0ZXhDb3VudCkuaWYgewoJCQlsZXQgbSA9IHNlbGYuYWRqYWNlbmN5TWF0cml4OwoJCQlsZXQgbiA9IGFHcmFwaC5hZGphY2VuY3lNYXRyaXg7CgkJCShtICsgbikuYWRqYWNlbmN5R3JhcGgKCQl9IHsKCQkJc2VsZi5lcnJvcignQEdyYXBoPj5ncmFwaFN1bTogbm9uLWVxdWFsIHZlcnRleCBjb3VudHMnKQoJCX0KCX0=",
  sl.annotateFunction(function (_self, _aGraph) {
    /* Statements */
    return _if_3(
      _equalsSign_2(_vertexCount_1(_self), _vertexCount_1(_aGraph)),
      sl.annotateFunction(function () {
        /* Statements */
        let _m = _adjacencyMatrix_1(_self);
        let _n = _adjacencyMatrix_1(_aGraph);
        return _adjacencyGraph_1(_plusSign_2(_m, _n));
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "@Graph>>graphSum: non-equal vertex counts");
      }, []),
    );
  }, ["self", "aGraph"]),
], [
  ["hasValidEdgeList"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHYgPSBzZWxmLnZlcnRleExpc3Q7CgkJc2VsZi5lZGdlTGlzdC5hbGxTYXRpc2Z5IHsgOmVkZ2UgfAoJCQl2LmluY2x1ZGVzKGVkZ2VbMV0pICYgewoJCQkJdi5pbmNsdWRlcyhlZGdlWzJdKQoJCQl9CgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _v = _vertexList_1(_self);
    return _allSatisfy_2(
      _edgeList_1(_self),
      sl.annotateFunction(function (_edge) {
        /* Statements */
        return _ampersand_2(
          _includes_2(_v, _at_2(_edge, 1n)),
          sl.annotateFunction(function () {
            /* Statements */
            return _includes_2(_v, _at_2(_edge, 2n));
          }, []),
        );
      }, ["edge"]),
    );
  }, ["self"]),
], [
  ["inEdgeListOf"],
  ["self", "vertex"],
  "eyA6c2VsZiA6dmVydGV4IHwKCQlzZWxmLmVkZ2VMaXN0LnNlbGVjdCB7IDplZGdlIHwKCQkJKGVkZ2VbMl0gPSB2ZXJ0ZXgpIHwgewoJCQkJZWRnZS5pc1VuZGlyZWN0ZWQgJiB7CgkJCQkJZWRnZVsxXSA9IHZlcnRleAoJCQkJfQoJCQl9CgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _vertex) {
    /* Statements */
    return _select_2(
      _edgeList_1(_self),
      sl.annotateFunction(function (_edge) {
        /* Statements */
        return _verticalLine_2(
          _equalsSign_2(_at_2(_edge, 2n), _vertex),
          sl.annotateFunction(function () {
            /* Statements */
            return _ampersand_2(
              _isUndirected_1(_edge),
              sl.annotateFunction(function () {
                /* Statements */
                return _equalsSign_2(_at_2(_edge, 1n), _vertex);
              }, []),
            );
          }, []),
        );
      }, ["edge"]),
    );
  }, ["self", "vertex"]),
], [
  ["incidenceGraph"],
  ["self", "vertex"],
  "eyA6c2VsZiA6dmVydGV4IHwKCQlzZWxmLmluY2lkZW5jZUxpc3QodmVydGV4KS5HcmFwaAoJfQ==",
  sl.annotateFunction(function (_self, _vertex) {
    /* Statements */
    return _Graph_1(_incidenceList_2(_self, _vertex));
  }, ["self", "vertex"]),
], [
  ["incidenceList"],
  ["self", "vertex"],
  "eyA6c2VsZiA6dmVydGV4IHwKCQlzZWxmLmVkZ2VMaXN0LnNlbGVjdCB7IDplYWNoIHwKCQkJZWFjaFsxXSA9IHZlcnRleCB8IHsKCQkJCWVhY2hbMl0gPSB2ZXJ0ZXgKCQkJfQoJCX0KCX0=",
  sl.annotateFunction(function (_self, _vertex) {
    /* Statements */
    return _select_2(
      _edgeList_1(_self),
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _verticalLine_2(
          _equalsSign_2(_at_2(_each, 1n), _vertex),
          sl.annotateFunction(function () {
            /* Statements */
            return _equalsSign_2(_at_2(_each, 2n), _vertex);
          }, []),
        );
      }, ["each"]),
    );
  }, ["self", "vertex"]),
], [
  ["incidenceMatrix"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi52ZXJ0ZXhMaXN0LmNvbGxlY3QgeyA6diB8CgkJCXNlbGYuZWRnZUxpc3QuY29sbGVjdCB7IDplIHwKCQkJCWUuaXNVbmRpcmVjdGVkRWRnZS5pZiB7CgkJCQkJKGVbMV0gPSB2KS5pZiB7CgkJCQkJCShlWzJdID0gdikuaWYgewoJCQkJCQkJMgoJCQkJCQl9IHsKCQkJCQkJCTEKCQkJCQkJfQoJCQkJCX0gewoJCQkJCQkoZVsyXSA9IHYpLmlmIHsKCQkJCQkJCTEKCQkJCQkJfSB7CgkJCQkJCQkwCgkJCQkJCX0KCQkJCQl9CgkJCQl9IHsKCQkJCQllLmlzRGlyZWN0ZWRFZGdlLmlmIHsKCQkJCQkJKGVbMV0gPSB2KS5pZiB7CgkJCQkJCQkoZVsyXSA9IHYpLmlmIHsKCQkJCQkJCQktMgoJCQkJCQkJfSB7CgkJCQkJCQkJLTEKCQkJCQkJCX0KCQkJCQkJfSB7CgkJCQkJCQkoZVsyXSA9IHYpLmlmIHsKCQkJCQkJCQkxCgkJCQkJCQl9IHsKCQkJCQkJCQkwCgkJCQkJCQl9CgkJCQkJCX0KCQkJCQl9IHsKCQkJCQkJc2VsZi5lcnJvcignQEdyYXBoPj5pbmNpZGVuY2VNYXRyaXg6IGludmFsaWQgZWRnZScpCgkJCQkJfQoJCQkJfQoJCQl9CgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _collect_2(
      _vertexList_1(_self),
      sl.annotateFunction(function (_v) {
        /* Statements */
        return _collect_2(
          _edgeList_1(_self),
          sl.annotateFunction(function (_e) {
            /* Statements */
            return _if_3(
              _isUndirectedEdge_1(_e),
              sl.annotateFunction(function () {
                /* Statements */
                return _if_3(
                  _equalsSign_2(_at_2(_e, 1n), _v),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _if_3(
                      _equalsSign_2(_at_2(_e, 2n), _v),
                      sl.annotateFunction(function () {
                        /* Statements */
                        return 2n;
                      }, []),
                      sl.annotateFunction(function () {
                        /* Statements */
                        return 1n;
                      }, []),
                    );
                  }, []),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _if_3(
                      _equalsSign_2(_at_2(_e, 2n), _v),
                      sl.annotateFunction(function () {
                        /* Statements */
                        return 1n;
                      }, []),
                      sl.annotateFunction(function () {
                        /* Statements */
                        return 0n;
                      }, []),
                    );
                  }, []),
                );
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                return _if_3(
                  _isDirectedEdge_1(_e),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _if_3(
                      _equalsSign_2(_at_2(_e, 1n), _v),
                      sl.annotateFunction(function () {
                        /* Statements */
                        return _if_3(
                          _equalsSign_2(_at_2(_e, 2n), _v),
                          sl.annotateFunction(function () {
                            /* Statements */
                            return -2n;
                          }, []),
                          sl.annotateFunction(function () {
                            /* Statements */
                            return -1n;
                          }, []),
                        );
                      }, []),
                      sl.annotateFunction(function () {
                        /* Statements */
                        return _if_3(
                          _equalsSign_2(_at_2(_e, 2n), _v),
                          sl.annotateFunction(function () {
                            /* Statements */
                            return 1n;
                          }, []),
                          sl.annotateFunction(function () {
                            /* Statements */
                            return 0n;
                          }, []),
                        );
                      }, []),
                    );
                  }, []),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _error_2(
                      _self,
                      "@Graph>>incidenceMatrix: invalid edge",
                    );
                  }, []),
                );
              }, []),
            );
          }, ["e"]),
        );
      }, ["v"]),
    );
  }, ["self"]),
], [
  ["includesEdge"],
  ["self", "edge"],
  "eyA6c2VsZiA6ZWRnZSB8CgkJc2VsZi5lZGdlTGlzdC5hbnlTYXRpc2Z5IHsgOmVhY2ggfAoJCQllYWNoLm1hdGNoZXNFZGdlKGVkZ2UpCgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _edge) {
    /* Statements */
    return _anySatisfy_2(
      _edgeList_1(_self),
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _matchesEdge_2(_each, _edge);
      }, ["each"]),
    );
  }, ["self", "edge"]),
], [
  ["includesVertex"],
  ["self", "vertex"],
  "eyA6c2VsZiA6dmVydGV4IHwKCQlzZWxmLnZlcnRleExpc3QuaW5jbHVkZXModmVydGV4KQoJfQ==",
  sl.annotateFunction(function (_self, _vertex) {
    /* Statements */
    return _includes_2(_vertexList_1(_self), _vertex);
  }, ["self", "vertex"]),
], [
  ["isDirected"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5lZGdlTGlzdC5hbGxTYXRpc2Z5KGlzRGlyZWN0ZWRFZGdlLzEpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _allSatisfy_2(_edgeList_1(_self), _isDirectedEdge_1);
  }, ["self"]),
], [
  ["isEmpty"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5lZGdlQ291bnQgPSAwCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _equalsSign_2(_edgeCount_1(_self), 0n);
  }, ["self"]),
], [
  ["isLoopFree"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5lZGdlTGlzdC5hbGxTYXRpc2Z5IHsgOmVhY2ggfAoJCQllYWNoWzFdICE9IGVhY2hbMl0KCQl9Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _allSatisfy_2(
      _edgeList_1(_self),
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _exclamationMarkEqualsSign_2(_at_2(_each, 1n), _at_2(_each, 2n));
      }, ["each"]),
    );
  }, ["self"]),
], [
  ["isMixed"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5lZGdlTGlzdC5hbnlTYXRpc2Z5KGlzRGlyZWN0ZWRFZGdlLzEpICYgewoJCQlzZWxmLmVkZ2VMaXN0LmFueVNhdGlzZnkoaXNVbmRpcmVjdGVkRWRnZS8xKQoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _ampersand_2(
      _anySatisfy_2(_edgeList_1(_self), _isDirectedEdge_1),
      sl.annotateFunction(function () {
        /* Statements */
        return _anySatisfy_2(_edgeList_1(_self), _isUndirectedEdge_1);
      }, []),
    );
  }, ["self"]),
], [
  ["isRegular"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi52ZXJ0ZXhEZWdyZWUubnViLnNpemUgPSAxCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _equalsSign_2(_size_1(_nub_1(_vertexDegree_1(_self))), 1n);
  }, ["self"]),
], [
  ["isSimilar", "tilde"],
  ["self", "aGraph"],
  "eyA6c2VsZiA6YUdyYXBoIHwKCQlzZWxmLnZlcnRleExpc3Quc29ydCA9IGFHcmFwaC52ZXJ0ZXhMaXN0LnNvcnQgJiB7CgkJCXNlbGYuZWRnZUxpc3Quc29ydCA9IGFHcmFwaC5lZGdlTGlzdC5zb3J0CgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _aGraph) {
    /* Statements */
    return _ampersand_2(
      _equalsSign_2(
        _sort_1(_vertexList_1(_self)),
        _sort_1(_vertexList_1(_aGraph)),
      ),
      sl.annotateFunction(function () {
        /* Statements */
        return _equalsSign_2(
          _sort_1(_edgeList_1(_self)),
          _sort_1(_edgeList_1(_aGraph)),
        );
      }, []),
    );
  }, ["self", "aGraph"]),
], [
  ["isSingleton"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc0VtcHR5ICYgewoJCQlzZWxmLnZlcnRleENvdW50ID0gMQoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _ampersand_2(
      _isEmpty_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _equalsSign_2(_vertexCount_1(_self), 1n);
      }, []),
    );
  }, ["self"]),
], [
  ["isUndirected"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5lZGdlTGlzdC5hbGxTYXRpc2Z5KGlzVW5kaXJlY3RlZEVkZ2UvMSkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _allSatisfy_2(_edgeList_1(_self), _isUndirectedEdge_1);
  }, ["self"]),
], [
  ["isValid"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5oYXNWYWxpZEVkZ2VMaXN0Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _hasValidEdgeList_1(_self);
  }, ["self"]),
], [
  ["kirchhoffMatrix"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHYgPSBzZWxmLnZlcnRleExpc3Q7CgkJeyA6aSA6aiB8CgkJCShpID0gaikuaWYgewoJCQkJc2VsZi52ZXJ0ZXhEZWdyZWUoaSkKCQkJfSB7CgkJCQlzZWxmLmluY2x1ZGVzRWRnZShpIC0tPiBqKS5pZiB7CgkJCQkJLTEKCQkJCX0gewoJCQkJCTAKCQkJCX0KCQkJfQoJCX0udGFibGUodiwgdikKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _v = _vertexList_1(_self);
    return _table_3(
      sl.annotateFunction(function (_i, _j) {
        /* Statements */
        return _if_3(
          _equalsSign_2(_i, _j),
          sl.annotateFunction(function () {
            /* Statements */
            return _vertexDegree_2(_self, _i);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _if_3(
              _includesEdge_2(
                _self,
                _hyphenMinusHyphenMinusGreaterThanSign_2(_i, _j),
              ),
              sl.annotateFunction(function () {
                /* Statements */
                return -1n;
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                return 0n;
              }, []),
            );
          }, []),
        );
      }, ["i", "j"]),
      _v,
      _v,
    );
  }, ["self"]),
], [
  ["labeledEdgeList"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzF8CgkJc2VsZi5lZGdlTGlzdC53aXRoQ29sbGVjdCgKCQkJc2VsZi5lZGdlTGFiZWxzKGFGdW5jdGlvbi8xKSwKCQkJLT4KCQkpCgl9",
  sl.annotateFunction(function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    ); /* Statements */
    return _withCollect_3(
      _edgeList_1(_self),
      _edgeLabels_2(_self, _aFunction_1),
      _hyphenMinusGreaterThanSign_2,
    );
  }, ["self", "aFunction/1"]),
], [
  ["labeledVertexList"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzF8CgkJc2VsZi52ZXJ0ZXhMaXN0LndpdGhDb2xsZWN0KAoJCQlzZWxmLnZlcnRleExhYmVscyhhRnVuY3Rpb24vMSksCgkJCS0+CgkJKQoJfQ==",
  sl.annotateFunction(function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    ); /* Statements */
    return _withCollect_3(
      _vertexList_1(_self),
      _vertexLabels_2(_self, _aFunction_1),
      _hyphenMinusGreaterThanSign_2,
    );
  }, ["self", "aFunction/1"]),
], [
  ["lineGraph"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGsgPSBzZWxmLmVkZ2VDb3VudDsKCQlsZXQgdiA9IFsxIC4uIGtdOwoJCWxldCBlID0gW107CgkJc2VsZi5pc1VuZGlyZWN0ZWQuaWZUcnVlIHsKCQkJMS50b0RvKGspIHsgOmkgfAoJCQkJKGkgKyAxKS50b0RvKGspIHsgOmogfAoJCQkJCXNlbGYuZWRnZUxpc3RbaV0uaGFzQ29tbW9uVmVydGV4KAoJCQkJCQlzZWxmLmVkZ2VMaXN0W2pdCgkJCQkJKS5pZlRydWUgewoJCQkJCQllLmFkZCEoW2ksIGpdKQoJCQkJCX0KCQkJCX0KCQkJfQoJCX07CgkJc2VsZi5pc0RpcmVjdGVkLmlmVHJ1ZSB7CgkJCTEudG9EbyhrKSB7IDppIHwKCQkJCShpICsgMSkudG9EbyhrKSB7IDpqIHwKCQkJCQkoCgkJCQkJCWkgIT0gaiAmIHsKCQkJCQkJCXNlbGYuZWRnZUxpc3RbaV1bMl0gPSBzZWxmLmVkZ2VMaXN0W2pdWzFdCgkJCQkJCX0KCQkJCQkpLmlmVHJ1ZSB7CgkJCQkJCWUuYWRkIShpIC0tPiBqKQoJCQkJCX0KCQkJCX0KCQkJfQoJCX07CgkJc2VsZi5pc01peGVkLmlmVHJ1ZSB7CgkJCXNlbGYuZXJyb3IoJ0BHcmFwaD4+bGluZUdyYXBoOiBtaXhlZCBncmFwaCcpCgkJfTsKCQlHcmFwaCh2LCBlKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _k = _edgeCount_1(_self);
    let _v = _listRange_2(1n, _k);
    let _e = [];
    _ifTrue_2(
      _isUndirected_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _toDo_3(
          1n,
          _k,
          sl.annotateFunction(function (_i) {
            /* Statements */
            return _toDo_3(
              _plusSign_2(_i, 1n),
              _k,
              sl.annotateFunction(function (_j) {
                /* Statements */
                return _ifTrue_2(
                  _hasCommonVertex_2(
                    _at_2(_edgeList_1(_self), _i),
                    _at_2(_edgeList_1(_self), _j),
                  ),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _addInPlace_2(_e, [_i, _j]);
                  }, []),
                );
              }, ["j"]),
            );
          }, ["i"]),
        );
      }, []),
    );
    _ifTrue_2(
      _isDirected_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _toDo_3(
          1n,
          _k,
          sl.annotateFunction(function (_i) {
            /* Statements */
            return _toDo_3(
              _plusSign_2(_i, 1n),
              _k,
              sl.annotateFunction(function (_j) {
                /* Statements */
                return _ifTrue_2(
                  _ampersand_2(
                    _exclamationMarkEqualsSign_2(_i, _j),
                    sl.annotateFunction(function () {
                      /* Statements */
                      return _equalsSign_2(
                        _at_2(_at_2(_edgeList_1(_self), _i), 2n),
                        _at_2(_at_2(_edgeList_1(_self), _j), 1n),
                      );
                    }, []),
                  ),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _addInPlace_2(
                      _e,
                      _hyphenMinusHyphenMinusGreaterThanSign_2(_i, _j),
                    );
                  }, []),
                );
              }, ["j"]),
            );
          }, ["i"]),
        );
      }, []),
    );
    _ifTrue_2(
      _isMixed_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "@Graph>>lineGraph: mixed graph");
      }, []),
    );
    return _Graph_2(_v, _e);
  }, ["self"]),
], [
  ["linearGraphPlot"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGsgPSBzZWxmLnZlcnRleENvdW50OwoJCWxldCBwID0gMS50b0NvbGxlY3QoaykgeyA6aSB8IFtpIDBdIH07CgkJbGV0IGUgPSBzZWxmLmVkZ2VMaXN0LmNvbGxlY3QgeyA6ZWFjaCB8CgkJCWxldCBbaSwgal0gPSBlYWNoOwoJCQlsZXQgeSA9IChqIC0gaSkgLyAyOwoJCQlsZXQgeCA9IGkgKyB5OwoJCQlMaW5lKFtpIDA7IHggeTsgaiAwXSkKCQl9OwoJCVsKCQkJTGluZShbMSAwOyBrIDBdKSwKCQkJUG9pbnRDbG91ZChwKSwKCQkJUG9pbnQoWzEsIGsgLyAyXSksCgkJCWUKCQldLkxpbmVEcmF3aW5nCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _k = _vertexCount_1(_self);
    let _p = _toCollect_3(
      1n,
      _k,
      sl.annotateFunction(function (_i) {
        /* Statements */
        return [_i, 0n];
      }, ["i"]),
    );
    let _e = _collect_2(
      _edgeList_1(_self),
      sl.annotateFunction(function (_each) {
        /* Statements */
        let __SplVar7 = _assertIsOfSize_2(_each, 2n);
        let _i = _at_2(__SplVar7, 1n);
        let _j = _at_2(__SplVar7, 2n);
        let _y = _solidus_2(_hyphenMinus_2(_j, _i), 2n);
        let _x = _plusSign_2(_i, _y);
        return _Line_1([[_i, 0n], [_x, _y], [_j, 0n]]);
      }, ["each"]),
    );
    return _LineDrawing_1([
      _Line_1([[1n, 0n], [_k, 0n]]),
      _PointCloud_1(_p),
      _Point_1([1n, _solidus_2(_k, 2n)]),
      _e,
    ]);
  }, ["self"]),
], [
  ["meanGraphDistance"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IG0gPSBzZWxmLmdyYXBoRGlzdGFuY2VNYXRyaXg7CgkJbS5vZmZEaWFnb25hbE1lYW4KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _m = _graphDistanceMatrix_1(_self);
    return _offDiagonalMean_1(_m);
  }, ["self"]),
], [
  ["neighbourhoodGraph"],
  ["self", "vertex"],
  "eyA6c2VsZiA6dmVydGV4IHwKCQlsZXQgdmVydGV4TGlzdCA9IFtdOwoJCXNlbGYuaW5jaWRlbmNlTGlzdCh2ZXJ0ZXgpLmRvIHsgOmVhY2ggfAoJCQl2ZXJ0ZXhMaXN0LmFkZEFsbCEoZWFjaC52ZXJ0ZXhMaXN0KQoJCX07CgkJc2VsZi5zdWJncmFwaCh2ZXJ0ZXhMaXN0KQoJfQ==",
  sl.annotateFunction(function (_self, _vertex) {
    /* Statements */
    let _vertexList = [];
    _do_2(
      _incidenceList_2(_self, _vertex),
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _addAllInPlace_2(_vertexList, _vertexList_1(_each));
      }, ["each"]),
    );
    return _subgraph_2(_self, _vertexList);
  }, ["self", "vertex"]),
], [
  ["neighbours"],
  ["self", "vertex"],
  "eyA6c2VsZiA6dmVydGV4IHwKCQlsZXQgdmVydGV4TGlzdCA9IFtdOwoJCXNlbGYuaW5jaWRlbmNlTGlzdCh2ZXJ0ZXgpLmRvIHsgOmVhY2ggfAoJCQl2ZXJ0ZXhMaXN0LmFkZEFsbCEoZWFjaC52ZXJ0ZXhMaXN0KQoJCX07CgkJdmVydGV4TGlzdC51bmlxdWUoPT0pLndpdGhvdXQhKHZlcnRleCkKCX0=",
  sl.annotateFunction(function (_self, _vertex) {
    /* Statements */
    let _vertexList = [];
    _do_2(
      _incidenceList_2(_self, _vertex),
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _addAllInPlace_2(_vertexList, _vertexList_1(_each));
      }, ["each"]),
    );
    return _withoutInPlace_2(
      _unique_2(_vertexList, _equalsSignEqualsSign_2),
      _vertex,
    );
  }, ["self", "vertex"]),
], [
  ["outEdgeListOf"],
  ["self", "vertex"],
  "eyA6c2VsZiA6dmVydGV4IHwKCQlzZWxmLmVkZ2VMaXN0LnNlbGVjdCB7IDplZGdlIHwKCQkJKGVkZ2VbMV0gPSB2ZXJ0ZXgpIHwgewoJCQkJZWRnZS5pc1VuZGlyZWN0ZWQgJiB7CgkJCQkJZWRnZVsyXSA9IHZlcnRleAoJCQkJfQoJCQl9CgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _vertex) {
    /* Statements */
    return _select_2(
      _edgeList_1(_self),
      sl.annotateFunction(function (_edge) {
        /* Statements */
        return _verticalLine_2(
          _equalsSign_2(_at_2(_edge, 1n), _vertex),
          sl.annotateFunction(function () {
            /* Statements */
            return _ampersand_2(
              _isUndirected_1(_edge),
              sl.annotateFunction(function () {
                /* Statements */
                return _equalsSign_2(_at_2(_edge, 2n), _vertex);
              }, []),
            );
          }, []),
        );
      }, ["edge"]),
    );
  }, ["self", "vertex"]),
], [
  ["plus", "plusSign"],
  ["self", "aGraph"],
  "eyA6c2VsZiA6YUdyYXBoIHwKCQlzZWxmLmdyYXBoU3VtKGFHcmFwaCkKCX0=",
  sl.annotateFunction(function (_self, _aGraph) {
    /* Statements */
    return _graphSum_2(_self, _aGraph);
  }, ["self", "aGraph"]),
], [
  ["seidelAdjacencyMatrix"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGEgPSBzZWxmLmdyYXBoQ29tcGxlbWVudC5hZGphY2VuY3lNYXRyaXg7CgkJbGV0IGIgPSBzZWxmLmFkamFjZW5jeU1hdHJpeDsKCQlhIC0gYgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _a = _adjacencyMatrix_1(_graphComplement_1(_self));
    let _b = _adjacencyMatrix_1(_self);
    return _hyphenMinus_2(_a, _b);
  }, ["self"]),
], [
  ["simpleGraph"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHYgPSBzZWxmLnZlcnRleExpc3Q7CgkJbGV0IGUgPSBVbnNvcnRlZFNldCgpOwoJCWUuY29tcGFyYXRvciA6PSBtYXRjaGVzRWRnZS8yOwoJCXNlbGYuZWRnZUxpc3QuZG8geyA6ZWFjaCB8CgkJCShlYWNoWzFdICE9IGVhY2hbMl0pLmlmVHJ1ZSB7CgkJCQllLmluY2x1ZGUhKGVhY2gpCgkJCX0KCQl9OwoJCUdyYXBoKHYsIGUuTGlzdCkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _v = _vertexList_1(_self);
    let _e = _UnsortedSet_0();
    _comparatorMutateInPlace_2(_e, _matchesEdge_2);
    _do_2(
      _edgeList_1(_self),
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _ifTrue_2(
          _exclamationMarkEqualsSign_2(_at_2(_each, 1n), _at_2(_each, 2n)),
          sl.annotateFunction(function () {
            /* Statements */
            return _includeInPlace_2(_e, _each);
          }, []),
        );
      }, ["each"]),
    );
    return _Graph_2(_v, _List_1(_e));
  }, ["self"]),
], [
  ["subgraph"],
  ["self", "vertexList"],
  "eyA6c2VsZiA6dmVydGV4TGlzdCB8CgkJc2VsZi5lZGdlTGlzdC5zZWxlY3QgeyA6ZWFjaCB8CgkJCXZlcnRleExpc3QuaW5jbHVkZXNBbGwoZWFjaC52ZXJ0ZXhMaXN0KQoJCX0uR3JhcGgKCX0=",
  sl.annotateFunction(function (_self, _vertexList) {
    /* Statements */
    return _Graph_1(
      _select_2(
        _edgeList_1(_self),
        sl.annotateFunction(function (_each) {
          /* Statements */
          return _includesAll_2(_vertexList, _vertexList_1(_each));
        }, ["each"]),
      ),
    );
  }, ["self", "vertexList"]),
], [
  ["treePlot"],
  ["self"],
  "eyA6c2VsZiB8CgkJUGxvdChbc2VsZl0sICdncmFwaCcsIChtZXRob2Q6ICdkb3QnKSkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _Plot_3([_self], "graph", _Record_1([["method", "dot"]]));
  }, ["self"]),
], [
  ["undirectedGraph"],
  ["self"],
  "eyA6c2VsZiB8CgkJR3JhcGgoCgkJCXNlbGYKCQkJLnZlcnRleExpc3QsCgkJCXNlbGYKCQkJLmVkZ2VMaXN0CgkJCS5jb2xsZWN0KFVuZGlyZWN0ZWRFZGdlLzEpCgkJCS5kZWxldGVEdXBsaWNhdGVzKG1hdGNoZXNFZGdlLzIpCgkJKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _Graph_2(
      _vertexList_1(_self),
      _deleteDuplicates_2(
        _collect_2(_edgeList_1(_self), _UndirectedEdge_1),
        _matchesEdge_2,
      ),
    );
  }, ["self"]),
], [
  ["vertexCount"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi52ZXJ0ZXhMaXN0LnNpemUKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _size_1(_vertexList_1(_self));
  }, ["self"]),
], [
  ["vertexDegree"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi52ZXJ0ZXhMaXN0LmNvbGxlY3QgeyA6dmVydGV4IHwKCQkJc2VsZi52ZXJ0ZXhEZWdyZWUodmVydGV4KQoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _collect_2(
      _vertexList_1(_self),
      sl.annotateFunction(function (_vertex) {
        /* Statements */
        return _vertexDegree_2(_self, _vertex);
      }, ["vertex"]),
    );
  }, ["self"]),
], [
  ["vertexDegree"],
  ["self", "vertex"],
  "eyA6c2VsZiA6dmVydGV4IHwKCQlsZXQgYW5zd2VyID0gMDsKCQlzZWxmLmVkZ2VMaXN0LmRvIHsgOmVhY2ggfAoJCQkodmVydGV4ID0gZWFjaFsxXSkuaWZUcnVlIHsKCQkJCWFuc3dlciA6PSBhbnN3ZXIgKyAxCgkJCX07CgkJCSh2ZXJ0ZXggPSBlYWNoWzJdKS5pZlRydWUgewoJCQkJYW5zd2VyIDo9IGFuc3dlciArIDEKCQkJfQoJCX07CgkJYW5zd2VyCgl9",
  sl.annotateFunction(function (_self, _vertex) {
    /* Statements */
    let _answer = 0n;
    _do_2(
      _edgeList_1(_self),
      sl.annotateFunction(function (_each) {
        /* Statements */
        _ifTrue_2(
          _equalsSign_2(_vertex, _at_2(_each, 1n)),
          sl.annotateFunction(function () {
            /* Statements */
            return _answer = _plusSign_2(_answer, 1n);
          }, []),
        );
        return _ifTrue_2(
          _equalsSign_2(_vertex, _at_2(_each, 2n)),
          sl.annotateFunction(function () {
            /* Statements */
            return _answer = _plusSign_2(_answer, 1n);
          }, []),
        );
      }, ["each"]),
    );
    return _answer;
  }, ["self", "vertex"]),
], [
  ["vertexInDegree"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi52ZXJ0ZXhMaXN0LmNvbGxlY3QgeyA6dmVydGV4IHwKCQkJc2VsZi52ZXJ0ZXhJbkRlZ3JlZSh2ZXJ0ZXgpCgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _collect_2(
      _vertexList_1(_self),
      sl.annotateFunction(function (_vertex) {
        /* Statements */
        return _vertexInDegree_2(_self, _vertex);
      }, ["vertex"]),
    );
  }, ["self"]),
], [
  ["vertexInDegree"],
  ["self", "vertex"],
  "eyA6c2VsZiA6dmVydGV4IHwKCQlsZXQgYW5zd2VyID0gMDsKCQlzZWxmLnZlcnRleEluTmVpZ2hib3Vyc0RvKHZlcnRleCkgeyA6dW51c2VkIHwKCQkJYW5zd2VyIDo9IGFuc3dlciArIDEKCQl9OwoJCWFuc3dlcgoJfQ==",
  sl.annotateFunction(function (_self, _vertex) {
    /* Statements */
    let _answer = 0n;
    _vertexInNeighboursDo_3(
      _self,
      _vertex,
      sl.annotateFunction(function (_unused) {
        /* Statements */
        return _answer = _plusSign_2(_answer, 1n);
      }, ["unused"]),
    );
    return _answer;
  }, ["self", "vertex"]),
], [
  ["vertexInNeighbours"],
  ["self", "vertex"],
  "eyA6c2VsZiA6dmVydGV4IHwKCQlsZXQgYW5zd2VyID0gW107CgkJc2VsZi52ZXJ0ZXhJbk5laWdoYm91cnNEbyh2ZXJ0ZXgpIHsgOmVhY2ggfAoJCQlhbnN3ZXIuYWRkIShlYWNoKQoJCX07CgkJYW5zd2VyCgl9",
  sl.annotateFunction(function (_self, _vertex) {
    /* Statements */
    let _answer = [];
    _vertexInNeighboursDo_3(
      _self,
      _vertex,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _addInPlace_2(_answer, _each);
      }, ["each"]),
    );
    return _answer;
  }, ["self", "vertex"]),
], [
  ["vertexInNeighboursDo"],
  ["self", "vertex", "aFunction/1"],
  "eyA6c2VsZiA6dmVydGV4IDphRnVuY3Rpb24vMSB8CgkJc2VsZi5lZGdlTGlzdC5kbyB7IDplYWNoIHwKCQkJKHZlcnRleCA9IGVhY2hbMl0pLmlmVHJ1ZSB7CgkJCQlhRnVuY3Rpb24oZWFjaFsxXSkKCQkJfTsKCQkJZWFjaC5pc1VuZGlyZWN0ZWRFZGdlLmlmVHJ1ZSB7CgkJCQkodmVydGV4ID0gZWFjaFsxXSkuaWZUcnVlIHsKCQkJCQlhRnVuY3Rpb24oZWFjaFsyXSkKCQkJCX0KCQkJfQoJCX0KCX0=",
  sl.annotateFunction(function (_self, _vertex, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _vertex, _aFunction_1",
    ); /* Statements */
    return _do_2(
      _edgeList_1(_self),
      sl.annotateFunction(function (_each) {
        /* Statements */
        _ifTrue_2(
          _equalsSign_2(_vertex, _at_2(_each, 2n)),
          sl.annotateFunction(function () {
            /* Statements */
            return _aFunction_1(_at_2(_each, 1n));
          }, []),
        );
        return _ifTrue_2(
          _isUndirectedEdge_1(_each),
          sl.annotateFunction(function () {
            /* Statements */
            return _ifTrue_2(
              _equalsSign_2(_vertex, _at_2(_each, 1n)),
              sl.annotateFunction(function () {
                /* Statements */
                return _aFunction_1(_at_2(_each, 2n));
              }, []),
            );
          }, []),
        );
      }, ["each"]),
    );
  }, ["self", "vertex", "aFunction/1"]),
], [
  ["vertexOutDegree"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi52ZXJ0ZXhMaXN0LmNvbGxlY3QgeyA6dmVydGV4IHwKCQkJc2VsZi52ZXJ0ZXhPdXREZWdyZWUodmVydGV4KQoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _collect_2(
      _vertexList_1(_self),
      sl.annotateFunction(function (_vertex) {
        /* Statements */
        return _vertexOutDegree_2(_self, _vertex);
      }, ["vertex"]),
    );
  }, ["self"]),
], [
  ["vertexOutDegree"],
  ["self", "vertex"],
  "eyA6c2VsZiA6dmVydGV4IHwKCQlsZXQgYW5zd2VyID0gMDsKCQlzZWxmLnZlcnRleE91dERvKHZlcnRleCkgeyA6dW51c2VkIHwKCQkJYW5zd2VyIDo9IGFuc3dlciArIDEKCQl9OwoJCWFuc3dlcgoJfQ==",
  sl.annotateFunction(function (_self, _vertex) {
    /* Statements */
    let _answer = 0n;
    _vertexOutDo_3(
      _self,
      _vertex,
      sl.annotateFunction(function (_unused) {
        /* Statements */
        return _answer = _plusSign_2(_answer, 1n);
      }, ["unused"]),
    );
    return _answer;
  }, ["self", "vertex"]),
], [
  ["vertexOutDo"],
  ["self", "vertex", "aFunction/1"],
  "eyA6c2VsZiA6dmVydGV4IDphRnVuY3Rpb24vMSB8CgkJc2VsZi5lZGdlTGlzdC5kbyB7IDplYWNoIHwKCQkJKHZlcnRleCA9IGVhY2hbMV0pLmlmVHJ1ZSB7CgkJCQlhRnVuY3Rpb24oZWFjaFsyXSkKCQkJfTsKCQkJZWFjaC5pc1VuZGlyZWN0ZWRFZGdlLmlmVHJ1ZSB7CgkJCQkodmVydGV4ID0gZWFjaFsyXSkuaWZUcnVlIHsKCQkJCQlhRnVuY3Rpb24oZWFjaFsxXSkKCQkJCX0KCQkJfQoJCX0KCX0=",
  sl.annotateFunction(function (_self, _vertex, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _vertex, _aFunction_1",
    ); /* Statements */
    return _do_2(
      _edgeList_1(_self),
      sl.annotateFunction(function (_each) {
        /* Statements */
        _ifTrue_2(
          _equalsSign_2(_vertex, _at_2(_each, 1n)),
          sl.annotateFunction(function () {
            /* Statements */
            return _aFunction_1(_at_2(_each, 2n));
          }, []),
        );
        return _ifTrue_2(
          _isUndirectedEdge_1(_each),
          sl.annotateFunction(function () {
            /* Statements */
            return _ifTrue_2(
              _equalsSign_2(_vertex, _at_2(_each, 2n)),
              sl.annotateFunction(function () {
                /* Statements */
                return _aFunction_1(_at_2(_each, 1n));
              }, []),
            );
          }, []),
        );
      }, ["each"]),
    );
  }, ["self", "vertex", "aFunction/1"]),
], [
  ["vertexOutNeighbours"],
  ["self", "vertex"],
  "eyA6c2VsZiA6dmVydGV4IHwKCQlsZXQgYW5zd2VyID0gW107CgkJc2VsZi52ZXJ0ZXhPdXREbyh2ZXJ0ZXgpIHsgOmVhY2ggfAoJCQlhbnN3ZXIuYWRkIShlYWNoKQoJCX07CgkJYW5zd2VyCgl9",
  sl.annotateFunction(function (_self, _vertex) {
    /* Statements */
    let _answer = [];
    _vertexOutDo_3(
      _self,
      _vertex,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _addInPlace_2(_answer, _each);
      }, ["each"]),
    );
    return _answer;
  }, ["self", "vertex"]),
]]);
_declareType_6("Graph", false, "Graph", ["@Object", "@Graph"], [
  "vertexList",
  "edgeList",
  "properties",
], null);
_declareMethodList_3(["Graph"], "Graph", [[
  ["addEdge"],
  ["self", "edge"],
  "eyA6c2VsZiA6ZWRnZSB8CgkJc2VsZi5lZGdlTGlzdC5hZGQhKGVkZ2UpCgl9",
  sl.annotateFunction(function (_self, _edge) {
    /* Statements */
    return _addInPlace_2(_edgeList_1(_self), _edge);
  }, ["self", "edge"]),
], [
  ["dotDrawing"],
  ["self", "options"],
  "eyA6c2VsZiA6b3B0aW9ucyB8CgkJbGV0IGxheW91dEVuZ2luZSA9IG9wdGlvbnNbJ21ldGhvZCddOwoJCXNlbGYKCQkuZG90R3JhcGhMYW5ndWFnZSgKCQkJb3B0aW9ucwoJCSkuZG90TGF5b3V0KAoJCQknc3ZnJywKCQkJbGF5b3V0RW5naW5lCgkJKS50aGVuIHsgOmFuc3dlciB8CgkJCWFuc3dlci5TdmcKCQl9Cgl9",
  sl.annotateFunction(function (_self, _options) {
    /* Statements */
    let _layoutEngine = _at_2(_options, "method");
    return _then_2(
      _dotLayout_3(_dotGraphLanguage_2(_self, _options), "svg", _layoutEngine),
      sl.annotateFunction(function (_answer) {
        /* Statements */
        return _Svg_1(_answer);
      }, ["answer"]),
    );
  }, ["self", "options"]),
], [
  ["edgeLabels"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5wcm9wZXJ0aWVzWydlZGdlTGFiZWxzJ10KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _at_2(_properties_1(_self), "edgeLabels");
  }, ["self"]),
], [
  ["edgeLabels"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCXNlbGYucHJvcGVydGllcy5hdElmQWJzZW50KCdlZGdlTGFiZWxzJykgewoJCQlzZWxmLmVkZ2VMaXN0LmNvbGxlY3QoYUZ1bmN0aW9uLzEpCgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    ); /* Statements */
    return _atIfAbsent_3(
      _properties_1(_self),
      "edgeLabels",
      sl.annotateFunction(function () {
        /* Statements */
        return _collect_2(_edgeList_1(_self), _aFunction_1);
      }, []),
    );
  }, ["self", "aFunction/1"]),
], [
  ["edgeLabelsMutateInPlace"],
  ["self", "aList"],
  "eyA6c2VsZiA6YUxpc3QgfAoJCXNlbGYucHJvcGVydGllc1snZWRnZUxhYmVscyddIDo9IGFMaXN0OwoJCXNlbGYKCX0=",
  sl.annotateFunction(function (_self, _aList) {
    /* Statements */
    _putInPlace_3(_properties_1(_self), "edgeLabels", _aList);
    return _self;
  }, ["self", "aList"]),
], [
  ["edgeWeights"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5wcm9wZXJ0aWVzLmF0SWZBYnNlbnQoJ2VkZ2VXZWlnaHRzJykgewoJCQlMaXN0KHNlbGYuZWRnZUNvdW50LCAxKQoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _atIfAbsent_3(
      _properties_1(_self),
      "edgeWeights",
      sl.annotateFunction(function () {
        /* Statements */
        return _List_2(_edgeCount_1(_self), 1n);
      }, []),
    );
  }, ["self"]),
], [
  ["edgeWeightsInPlace"],
  ["self", "aList"],
  "eyA6c2VsZiA6YUxpc3QgfAoJCXNlbGYucHJvcGVydGllc1snZWRnZVdlaWdodHMnXSA6PSBhTGlzdDsKCQlzZWxmCgl9",
  sl.annotateFunction(function (_self, _aList) {
    /* Statements */
    _putInPlace_3(_properties_1(_self), "edgeWeights", _aList);
    return _self;
  }, ["self", "aList"]),
], [
  ["hasEdgeLabels"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5wcm9wZXJ0aWVzLmluY2x1ZGVzS2V5KCdlZGdlTGFiZWxzJykKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _includesKey_2(_properties_1(_self), "edgeLabels");
  }, ["self"]),
], [
  ["hasVertexLabels"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5wcm9wZXJ0aWVzLmluY2x1ZGVzS2V5KCd2ZXJ0ZXhMYWJlbHMnKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _includesKey_2(_properties_1(_self), "vertexLabels");
  }, ["self"]),
], [
  ["includeEdge"],
  ["self", "edge"],
  "eyA6c2VsZiA6ZWRnZSB8CgkJc2VsZi5pbmNsdWRlc0VkZ2UoZWRnZSkuaWZGYWxzZSB7CgkJCXNlbGYuYWRkRWRnZShlZGdlKQoJCX0KCX0=",
  sl.annotateFunction(function (_self, _edge) {
    /* Statements */
    return _ifFalse_2(
      _includesEdge_2(_self, _edge),
      sl.annotateFunction(function () {
        /* Statements */
        return _addEdge_2(_self, _edge);
      }, []),
    );
  }, ["self", "edge"]),
], [
  ["isEdgeWeightedGraph"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5wcm9wZXJ0aWVzLmluY2x1ZGVzS2V5KCdlZGdlV2VpZ2h0cycpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _includesKey_2(_properties_1(_self), "edgeWeights");
  }, ["self"]),
], [
  ["printString"],
  ["self"],
  "eyA6c2VsZiB8CgkJJ0dyYXBoKCUpJy5mb3JtYXQoW3NlbGYuZWRnZUxpc3RdKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _format_2("Graph(%)", [_edgeList_1(_self)]);
  }, ["self"]),
], [
  ["vertexCoordinates"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5wcm9wZXJ0aWVzWyd2ZXJ0ZXhDb29yZGluYXRlcyddCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _at_2(_properties_1(_self), "vertexCoordinates");
  }, ["self"]),
], [
  ["vertexCoordinatesMutateInPlace"],
  ["self", "aList"],
  "eyA6c2VsZiA6YUxpc3QgfAoJCXNlbGYucHJvcGVydGllc1sndmVydGV4Q29vcmRpbmF0ZXMnXSA6PSBhTGlzdDsKCQlzZWxmCgl9",
  sl.annotateFunction(function (_self, _aList) {
    /* Statements */
    _putInPlace_3(_properties_1(_self), "vertexCoordinates", _aList);
    return _self;
  }, ["self", "aList"]),
], [
  ["vertexLabels"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCXNlbGYucHJvcGVydGllcy5hdElmQWJzZW50KCd2ZXJ0ZXhMYWJlbHMnKSB7CgkJCXNlbGYudmVydGV4TGlzdC5jb2xsZWN0KGFGdW5jdGlvbi8xKQoJCX0KCX0=",
  sl.annotateFunction(function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    ); /* Statements */
    return _atIfAbsent_3(
      _properties_1(_self),
      "vertexLabels",
      sl.annotateFunction(function () {
        /* Statements */
        return _collect_2(_vertexList_1(_self), _aFunction_1);
      }, []),
    );
  }, ["self", "aFunction/1"]),
], [
  ["vertexLabels"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5wcm9wZXJ0aWVzWyd2ZXJ0ZXhMYWJlbHMnXQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _at_2(_properties_1(_self), "vertexLabels");
  }, ["self"]),
], [
  ["vertexLabelsMutateInPlace"],
  ["self", "aList"],
  "eyA6c2VsZiA6YUxpc3QgfAoJCXNlbGYucHJvcGVydGllc1sndmVydGV4TGFiZWxzJ10gOj0gYUxpc3Q7CgkJc2VsZgoJfQ==",
  sl.annotateFunction(function (_self, _aList) {
    /* Statements */
    _putInPlace_3(_properties_1(_self), "vertexLabels", _aList);
    return _self;
  }, ["self", "aList"]),
]]);
_declareMethodList_3(["List", "Range"], "Graph", [[
  ["Graph"],
  ["vertexList", "edgeList"],
  "eyA6dmVydGV4TGlzdCA6ZWRnZUxpc3QgfAoJCW5ld0dyYXBoKCkuaW5pdGlhbGl6ZVNsb3RzKAoJCQl2ZXJ0ZXhMaXN0LAoJCQllZGdlTGlzdC5lZGdlTGlzdCwKCQkJUmVjb3JkKCkKCQkpCgl9",
  sl.annotateFunction(function (_vertexList, _edgeList) {
    /* Statements */
    return _initializeSlots_4(
      _newGraph_0(),
      _vertexList,
      _edgeList_1(_edgeList),
      _Record_0(),
    );
  }, ["vertexList", "edgeList"]),
]]);
_declareMethodList_3(["Integer", "@SmallInteger"], "Graph", [[
  ["balancedCayleyTree"],
  ["n", "k"],
  "eyA6biA6ayB8CgkJbGV0IGdhcExpc3QgPSBbMUxdICsrIDBMLnRvQ29sbGVjdChrIC0gMUwpIHsgOmkgfAoJCQluICogKChuIC0gMUwpIF4gaSkKCQl9OwoJCWxldCBzdGFydExpc3QgPSAoWzBMXSArKyBnYXBMaXN0KS5wcmVmaXhTdW0gKyAxTDsKCQlsZXQgdiA9IFsxTCAuLiBnYXBMaXN0LnN1bV07CgkJbGV0IGUgPSBbXTsKCQkxTC50b0RvKGspIHsgOmkgfAoJCQlsZXQgY291bnQgPSAoaSA9IDFMKS5pZiB7IG4gfSB7IG4gLSAxTCB9OwoJCQlsZXQgc3RhcnQgPSBzdGFydExpc3RbaV07CgkJCWxldCBnYXAgPSBnYXBMaXN0W2ldOwoJCQlsZXQgYmVnaW4gPSBzdGFydDsKCQkJbGV0IGVuZCA9IHN0YXJ0ICsgZ2FwOwoJCQlnYXAudGltZXNSZXBlYXQgewoJCQkJY291bnQudGltZXNSZXBlYXQgewoJCQkJCWUuYWRkIShiZWdpbiAtLS0gZW5kKTsKCQkJCQllbmQgOj0gZW5kICsgMUwKCQkJCX07CgkJCQliZWdpbiA6PSBiZWdpbiArIDFMCgkJCX0KCQl9OwoJCUdyYXBoKHYsIGUpCgl9",
  sl.annotateFunction(function (_n, _k) {
    /* Statements */
    let _gapList = _plusSignPlusSign_2(
      [1n],
      _toCollect_3(
        0n,
        _hyphenMinus_2(_k, 1n),
        sl.annotateFunction(function (_i) {
          /* Statements */
          return _asterisk_2(
            _n,
            _circumflexAccent_2(_hyphenMinus_2(_n, 1n), _i),
          );
        }, ["i"]),
      ),
    );
    let _startList = _plusSign_2(
      _prefixSum_1(_plusSignPlusSign_2([0n], _gapList)),
      1n,
    );
    let _v = _listRange_2(1n, _sum_1(_gapList));
    let _e = [];
    _toDo_3(
      1n,
      _k,
      sl.annotateFunction(function (_i) {
        /* Statements */
        let _count = _if_3(
          _equalsSign_2(_i, 1n),
          sl.annotateFunction(function () {
            /* Statements */
            return _n;
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _hyphenMinus_2(_n, 1n);
          }, []),
        );
        let _start = _at_2(_startList, _i);
        let _gap = _at_2(_gapList, _i);
        let _begin = _start;
        let _end = _plusSign_2(_start, _gap);
        return _timesRepeat_2(
          _gap,
          sl.annotateFunction(function () {
            /* Statements */
            _timesRepeat_2(
              _count,
              sl.annotateFunction(function () {
                /* Statements */
                _addInPlace_2(
                  _e,
                  _hyphenMinusHyphenMinusHyphenMinus_2(_begin, _end),
                );
                return _end = _plusSign_2(_end, 1n);
              }, []),
            );
            return _begin = _plusSign_2(_begin, 1n);
          }, []),
        );
      }, ["i"]),
    );
    return _Graph_2(_v, _e);
  }, ["n", "k"]),
], [
  ["bookGraph"],
  ["self"],
  "eyA6c2VsZiB8CgkJKHNlbGYgKyAxTCkuc3RhckdyYXBoCgkJLmdyYXBoUHJvZHVjdCgKCQkJMkwucGF0aEdyYXBoCgkJKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _graphProduct_2(
      _starGraph_1(_plusSign_2(_self, 1n)),
      _pathGraph_1(2n),
    );
  }, ["self"]),
], [
  ["cayleyTree"],
  ["n", "k"],
  "eyA6biA6ayB8CgkJbGV0IHYgPSBbMUwgLi4gbiArIDFMXTsKCQlsZXQgZSA9IDJMLnRvQ29sbGVjdChuICsgMUwpIHsgOmkgfAoJCQkxTCAtLS0gaQoJCX07CgkJewoJCQlrID4gMUwKCQl9LndoaWxlVHJ1ZSB7CgkJCWxldCBpID0gdi5sYXN0OwoJCQkxTC50b0RvKG4gLSAxTCkgeyA6aiB8CgkJCQl2LmFkZCEoaSArIGopOwoJCQkJZS5hZGQhKGkgLS0tIChpICsgaikpCgkJCX07CgkJCWsgOj0gayAtIDFMCgkJfTsKCQlHcmFwaCh2LCBlKQoJfQ==",
  sl.annotateFunction(function (_n, _k) {
    /* Statements */
    let _v = _listRange_2(1n, _plusSign_2(_n, 1n));
    let _e = _toCollect_3(
      2n,
      _plusSign_2(_n, 1n),
      sl.annotateFunction(function (_i) {
        /* Statements */
        return _hyphenMinusHyphenMinusHyphenMinus_2(1n, _i);
      }, ["i"]),
    );
    _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _greaterThanSign_2(_k, 1n);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _i = _last_1(_v);
        _toDo_3(
          1n,
          _hyphenMinus_2(_n, 1n),
          sl.annotateFunction(function (_j) {
            /* Statements */
            _addInPlace_2(_v, _plusSign_2(_i, _j));
            return _addInPlace_2(
              _e,
              _hyphenMinusHyphenMinusHyphenMinus_2(_i, _plusSign_2(_i, _j)),
            );
          }, ["j"]),
        );
        return _k = _hyphenMinus_2(_k, 1n);
      }, []),
    );
    return _Graph_2(_v, _e);
  }, ["n", "k"]),
], [
  ["circulantGraph"],
  ["self", "aList"],
  "eyA6c2VsZiA6YUxpc3QgfAoJCWxldCBlID0gW107CgkJMUwudG9EbyhzZWxmKSB7IDppIHwKCQkJYUxpc3QuZG8geyA6aiB8CgkJCQllLmFkZCEoW2ksIChpIC0gaikubW9kKHNlbGYsIDFMKV0pOwoJCQkJZS5hZGQhKFtpLCAoaSArIGopLm1vZChzZWxmLCAxTCldKQoJCQl9CgkJfTsKCQlHcmFwaChlKS5zaW1wbGVHcmFwaAoJfQ==",
  sl.annotateFunction(function (_self, _aList) {
    /* Statements */
    let _e = [];
    _toDo_3(
      1n,
      _self,
      sl.annotateFunction(function (_i) {
        /* Statements */
        return _do_2(
          _aList,
          sl.annotateFunction(function (_j) {
            /* Statements */
            _addInPlace_2(_e, [_i, _mod_3(_hyphenMinus_2(_i, _j), _self, 1n)]);
            return _addInPlace_2(_e, [
              _i,
              _mod_3(_plusSign_2(_i, _j), _self, 1n),
            ]);
          }, ["j"]),
        );
      }, ["i"]),
    );
    return _simpleGraph_1(_Graph_1(_e));
  }, ["self", "aList"]),
], [
  ["completeBipartiteGraph"],
  ["self", "anInteger"],
  "eyA6c2VsZiA6YW5JbnRlZ2VyIHwKCQlsZXQgdSA9IDFMLnRvKHNlbGYpOwoJCWxldCB2ID0gKHNlbGYgKyAxTCkudG8oc2VsZiArIGFuSW50ZWdlcik7CgkJbGV0IGUgPSBbXTsKCQl1LmRvIHsgOmkgfAoJCQllLmFkZEFsbCEoCgkJCQl2LmNvbGxlY3QgeyA6aiB8CgkJCQkJW2ksIGpdCgkJCQl9CgkJCSkKCQl9OwoJCUdyYXBoKHUgKysgdiwgZSkKCX0=",
  sl.annotateFunction(function (_self, _anInteger) {
    /* Statements */
    let _u = _to_2(1n, _self);
    let _v = _to_2(_plusSign_2(_self, 1n), _plusSign_2(_self, _anInteger));
    let _e = [];
    _do_2(
      _u,
      sl.annotateFunction(function (_i) {
        /* Statements */
        return _addAllInPlace_2(
          _e,
          _collect_2(
            _v,
            sl.annotateFunction(function (_j) {
              /* Statements */
              return [_i, _j];
            }, ["j"]),
          ),
        );
      }, ["i"]),
    );
    return _Graph_2(_plusSignPlusSign_2(_u, _v), _e);
  }, ["self", "anInteger"]),
], [
  ["completeGraph"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGVkZ2VMaXN0ID0gW107CgkJMUwudG9EbyhzZWxmKSB7IDppIHwKCQkJZWRnZUxpc3QuYWRkQWxsISgKCQkJCShpICsgMUwpLnRvKHNlbGYpLmNvbGxlY3QgeyA6aiB8CgkJCQkJW2ksIGpdCgkJCQl9CgkJCSkKCQl9OwoJCUdyYXBoKFsxTCAuLiBzZWxmXSwgZWRnZUxpc3QpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _edgeList = [];
    _toDo_3(
      1n,
      _self,
      sl.annotateFunction(function (_i) {
        /* Statements */
        return _addAllInPlace_2(
          _edgeList,
          _collect_2(
            _to_2(_plusSign_2(_i, 1n), _self),
            sl.annotateFunction(function (_j) {
              /* Statements */
              return [_i, _j];
            }, ["j"]),
          ),
        );
      }, ["i"]),
    );
    return _Graph_2(_listRange_2(1n, _self), _edgeList);
  }, ["self"]),
], [
  ["completeGraphDrawing"],
  ["self", "radius"],
  "eyA6c2VsZiA6cmFkaXVzIHwKCQlzZWxmLmNvbXBsZXRlR3JhcGguY2lyY3VsYXJHcmFwaFBsb3QoCgkJCSgKCQkJCXJhZGl1czogcmFkaXVzCgkJCSkKCQkpCgl9",
  sl.annotateFunction(function (_self, _radius) {
    /* Statements */
    return _circularGraphPlot_2(
      _completeGraph_1(_self),
      _Record_1([["radius", _radius]]),
    );
  }, ["self", "radius"]),
], [
  ["crownGraph"],
  ["n"],
  "eyA6biB8CgkJbGV0IGEgPSBbMUwgLi4gbl07CgkJbGV0IGIgPSBhICsgbjsKCQlsZXQgdiA9IGEgKysgYjsKCQlsZXQgZSA9IFtdOwoJCTFMLnRvRG8obikgeyA6aSB8CgkJCTFMLnRvRG8obikgeyA6aiB8CgkJCQkoaSAhPSBqKS5pZlRydWUgewoJCQkJCWUuYWRkIShhW2ldIC0tLSBiW2pdKQoJCQkJfQoJCQl9CgkJfTsKCQlHcmFwaCh2LCBlKQoJfQ==",
  sl.annotateFunction(function (_n) {
    /* Statements */
    let _a = _listRange_2(1n, _n);
    let _b = _plusSign_2(_a, _n);
    let _v = _plusSignPlusSign_2(_a, _b);
    let _e = [];
    _toDo_3(
      1n,
      _n,
      sl.annotateFunction(function (_i) {
        /* Statements */
        return _toDo_3(
          1n,
          _n,
          sl.annotateFunction(function (_j) {
            /* Statements */
            return _ifTrue_2(
              _exclamationMarkEqualsSign_2(_i, _j),
              sl.annotateFunction(function () {
                /* Statements */
                return _addInPlace_2(
                  _e,
                  _hyphenMinusHyphenMinusHyphenMinus_2(
                    _at_2(_a, _i),
                    _at_2(_b, _j),
                  ),
                );
              }, []),
            );
          }, ["j"]),
        );
      }, ["i"]),
    );
    return _Graph_2(_v, _e);
  }, ["n"]),
], [
  ["cubeGraph"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGsgPSAyTCBeIHNlbGY7CgkJbGV0IG0gPSAoayAtIDFMKS5pbnRlZ2VyTGVuZ3RoKDIpOwoJCWxldCBuID0gMEwudG9Db2xsZWN0KGsgLSAxTCkgeyA6ZWFjaCB8CgkJCWVhY2guaW50ZWdlckRpZ2l0cygyTCkucGFkTGVmdChbbV0sIDBMKQoJCX07CgkJbGV0IGUgPSBbXTsKCQkxTC50b0RvKGspIHsgOmkgfAoJCQlpLnRvRG8oaykgeyA6aiB8CgkJCQlsZXQgZCA9IG5baV0uaGFtbWluZ0Rpc3RhbmNlKG5bal0pOwoJCQkJKGQgPSAxTCkuaWZUcnVlIHsKCQkJCQllLmFkZCEoW2ksIGpdKQoJCQkJfQoJCQl9CgkJfTsKCQlHcmFwaChlKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _k = _circumflexAccent_2(2n, _self);
    let _m = _integerLength_2(_hyphenMinus_2(_k, 1n), 2n);
    let _n = _toCollect_3(
      0n,
      _hyphenMinus_2(_k, 1n),
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _padLeft_3(_integerDigits_2(_each, 2n), [_m], 0n);
      }, ["each"]),
    );
    let _e = [];
    _toDo_3(
      1n,
      _k,
      sl.annotateFunction(function (_i) {
        /* Statements */
        return _toDo_3(
          _i,
          _k,
          sl.annotateFunction(function (_j) {
            /* Statements */
            let _d = _hammingDistance_2(_at_2(_n, _i), _at_2(_n, _j));
            return _ifTrue_2(
              _equalsSign_2(_d, 1n),
              sl.annotateFunction(function () {
                /* Statements */
                return _addInPlace_2(_e, [_i, _j]);
              }, []),
            );
          }, ["j"]),
        );
      }, ["i"]),
    );
    return _Graph_1(_e);
  }, ["self"]),
], [
  ["cycleGraph"],
  ["self"],
  "eyA6c2VsZiB8CgkJMUwudG9Db2xsZWN0KHNlbGYpIHsgOmVhY2ggfAoJCQlbZWFjaCwgZWFjaCAlIHNlbGYgKyAxTF0KCQl9LkdyYXBoCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _Graph_1(
      _toCollect_3(
        1n,
        _self,
        sl.annotateFunction(function (_each) {
          /* Statements */
          return [_each, _plusSign_2(_percentSign_2(_each, _self), 1n)];
        }, ["each"]),
      ),
    );
  }, ["self"]),
], [
  ["cyclotomicGraph"],
  ["p"],
  "eyA6cCB8CgkJcC5pc1ByaW1lLmlmIHsKCQkJbGV0IHYgPSBbMUwgLi4gcF07CgkJCWxldCBlID0gW107CgkJCTFMLnRvQ29sbGVjdChwIC0gMUwpIHsgOmkgfAoJCQkJKGkgKyAxTCkudG9Db2xsZWN0KHApIHsgOmogfAoJCQkJCWlzQ3ViaWNSZXNpZHVlKGogLSBpLCBwKS5pZlRydWUgewoJCQkJCQllLmFkZCEoaSAtLS0gaikKCQkJCQl9CgkJCQl9CgkJCX07CgkJCUdyYXBoKHYsIGUpCgkJfSB7CgkJCXAuZXJyb3IoJ2N5Y2xvdG9taWNHcmFwaCcpCgkJfQoJfQ==",
  sl.annotateFunction(function (_p) {
    /* Statements */
    return _if_3(
      _isPrime_1(_p),
      sl.annotateFunction(function () {
        /* Statements */
        let _v = _listRange_2(1n, _p);
        let _e = [];
        _toCollect_3(
          1n,
          _hyphenMinus_2(_p, 1n),
          sl.annotateFunction(function (_i) {
            /* Statements */
            return _toCollect_3(
              _plusSign_2(_i, 1n),
              _p,
              sl.annotateFunction(function (_j) {
                /* Statements */
                return _ifTrue_2(
                  _isCubicResidue_2(_hyphenMinus_2(_j, _i), _p),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _addInPlace_2(
                      _e,
                      _hyphenMinusHyphenMinusHyphenMinus_2(_i, _j),
                    );
                  }, []),
                );
              }, ["j"]),
            );
          }, ["i"]),
        );
        return _Graph_2(_v, _e);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_p, "cyclotomicGraph");
      }, []),
    );
  }, ["p"]),
], [
  ["deBruijnGraph"],
  ["m", "n"],
  "eyA6bSA6biB8CgkJbGV0IG8gPSBuIC0gMUw7CgkJbGV0IGsgPSBtIF4gbjsKCQlsZXQgcyA9IDBMLnRvQ29sbGVjdChrIC0gMUwpIHsgOmkgfAoJCQlpLmludGVnZXJEaWdpdHMobSwgbikKCQl9OwoJCWxldCB2ID0gWzFMIC4uIGtdOwoJCWxldCBlID0gW107CgkJbGV0IHdpdGhMYWJlbHMgPSBmYWxzZTsKCQlbdiwgdl0udHVwbGVzRG8geyA6ZWFjaCB8CgkJCWxldCBbaSwgal0gPSBlYWNoOwoJCQlsZXQgW3AsIHFdID0gcy5hdEFsbChbaSwgal0pOwoJCQkocC5sYXN0KG8pID0gcS5maXJzdChvKSkuaWZUcnVlIHsKCQkJCWUuYWRkIShbaSwgal0pCgkJCX0KCQl9OwoJCWxldCBnID0gR3JhcGgodiwgZSk7CgkJd2l0aExhYmVscy5pZlRydWUgewoJCQlnLnZlcnRleExhYmVscyA6PSBzLmNvbGxlY3QgeyA6ZWFjaCB8CgkJCQllYWNoLmNvbGxlY3QoaW50ZWdlclN0cmluZy8xKS5zdHJpbmdDYXRlbmF0ZQoJCQl9CgkJfTsKCQlnCgl9",
  sl.annotateFunction(function (_m, _n) {
    /* Statements */
    let _o = _hyphenMinus_2(_n, 1n);
    let _k = _circumflexAccent_2(_m, _n);
    let _s = _toCollect_3(
      0n,
      _hyphenMinus_2(_k, 1n),
      sl.annotateFunction(function (_i) {
        /* Statements */
        return _integerDigits_3(_i, _m, _n);
      }, ["i"]),
    );
    let _v = _listRange_2(1n, _k);
    let _e = [];
    let _withLabels = false;
    _tuplesDo_2(
      [_v, _v],
      sl.annotateFunction(function (_each) {
        /* Statements */
        let __SplVar8 = _assertIsOfSize_2(_each, 2n);
        let _i = _at_2(__SplVar8, 1n);
        let _j = _at_2(__SplVar8, 2n);
        let __SplVar9 = _assertIsOfSize_2(_atAll_2(_s, [_i, _j]), 2n);
        let _p = _at_2(__SplVar9, 1n);
        let _q = _at_2(__SplVar9, 2n);
        return _ifTrue_2(
          _equalsSign_2(_last_2(_p, _o), _first_2(_q, _o)),
          sl.annotateFunction(function () {
            /* Statements */
            return _addInPlace_2(_e, [_i, _j]);
          }, []),
        );
      }, ["each"]),
    );
    let _g = _Graph_2(_v, _e);
    _ifTrue_2(
      _withLabels,
      sl.annotateFunction(function () {
        /* Statements */
        return _vertexLabelsMutateInPlace_2(
          _g,
          _collect_2(
            _s,
            sl.annotateFunction(function (_each) {
              /* Statements */
              return _stringCatenate_1(_collect_2(_each, _integerString_1));
            }, ["each"]),
          ),
        );
      }, []),
    );
    return _g;
  }, ["m", "n"]),
], [
  ["hammingGraph"],
  ["d", "q"],
  "eyA6ZCA6cSB8CgkJbGV0IGsgPSBxIF4gZDsKCQlsZXQgcyA9IFsxTCAuLiBxXS50dXBsZXMoZCk7CgkJbGV0IHYgPSBbMUwgLi4ga107CgkJbGV0IGUgPSBbXTsKCQkxTC50b0RvKGspIHsgOmkgfAoJCQkoaSArIDFMKS50b0RvKGspIHsgOmogfAoJCQkJbGV0IHAgPSBzW2ldOwoJCQkJbGV0IHEgPSBzW2pdOwoJCQkJKHAuaGFtbWluZ0Rpc3RhbmNlKHEpID0gMUwpLmlmVHJ1ZSB7CgkJCQkJZS5hZGQhKFtpLCBqXSkKCQkJCX0KCQkJfQoJCX07CgkJR3JhcGgodiwgZSkKCX0=",
  sl.annotateFunction(function (_d, _q) {
    /* Statements */
    let _k = _circumflexAccent_2(_q, _d);
    let _s = _tuples_2(_listRange_2(1n, _q), _d);
    let _v = _listRange_2(1n, _k);
    let _e = [];
    _toDo_3(
      1n,
      _k,
      sl.annotateFunction(function (_i) {
        /* Statements */
        return _toDo_3(
          _plusSign_2(_i, 1n),
          _k,
          sl.annotateFunction(function (_j) {
            /* Statements */
            let _p = _at_2(_s, _i);
            let _q = _at_2(_s, _j);
            return _ifTrue_2(
              _equalsSign_2(_hammingDistance_2(_p, _q), 1n),
              sl.annotateFunction(function () {
                /* Statements */
                return _addInPlace_2(_e, [_i, _j]);
              }, []),
            );
          }, ["j"]),
        );
      }, ["i"]),
    );
    return _Graph_2(_v, _e);
  }, ["d", "q"]),
], [
  ["hararyGraph"],
  ["k", "n"],
  "eyA6ayA6biB8CgkJaGFyYXJ5R3JhcGhFZGdlTGlzdChrLCBuKS5HcmFwaAoJfQ==",
  sl.annotateFunction(function (_k, _n) {
    /* Statements */
    return _Graph_1(_hararyGraphEdgeList_2(_k, _n));
  }, ["k", "n"]),
], [
  ["hararyGraphEdgeList"],
  ["k", "n"],
  "eyA6ayA6biB8CgkJay5pc0V2ZW4uaWYgewoJCQlsZXQgbSA9IGsgLy8gMkw7CgkJCWxldCBlID0gW107CgkJCTFMLnRvRG8obikgeyA6aSB8CgkJCQkxTC50b0RvKG0pIHsgOmogfAoJCQkJCWxldCB6ID0gKGkgKyBqKS5tb2QobiwgMUwpOwoJCQkJCWUuYWRkIShbaSwgel0pCgkJCQl9CgkJCX07CgkJCWUKCQl9IHsKCQkJKAoJCQkJay5pc09kZCAmIHsKCQkJCQluLmlzRXZlbgoJCQkJfQoJCQkpLmlmIHsKCQkJCWxldCBlID0gaGFyYXJ5R3JhcGhFZGdlTGlzdChrIC0gMUwsIG4pOwoJCQkJbGV0IG0gPSBuIC8vIDI7CgkJCQkxTC50b0RvKG0pIHsgOmkgfAoJCQkJCWUuYWRkIShbaSwgaSArIG1dKQoJCQkJfTsKCQkJCWUKCQkJfSB7CgkJCQlsZXQgZSA9IGhhcmFyeUdyYXBoRWRnZUxpc3QoayAtIDFMLCBuKTsKCQkJCWxldCBtID0gayAvLyAyOwoJCQkJMUwudG9EbygobiAtIDFMKSAvLyAyTCArIDFMKSB7IDppIHwKCQkJCQlsZXQgeiA9IChpICsgKG4gKyAxTCAvLyAyTCkpLm1vZChuLCAxTCk7CgkJCQkJZS5hZGQhKFtpLCB6XSkKCQkJCX07CgkJCQllCgkJCX0KCQl9Cgl9",
  sl.annotateFunction(function (_k, _n) {
    /* Statements */
    return _if_3(
      _isEven_1(_k),
      sl.annotateFunction(function () {
        /* Statements */
        let _m = _solidusSolidus_2(_k, 2n);
        let _e = [];
        _toDo_3(
          1n,
          _n,
          sl.annotateFunction(function (_i) {
            /* Statements */
            return _toDo_3(
              1n,
              _m,
              sl.annotateFunction(function (_j) {
                /* Statements */
                let _z = _mod_3(_plusSign_2(_i, _j), _n, 1n);
                return _addInPlace_2(_e, [_i, _z]);
              }, ["j"]),
            );
          }, ["i"]),
        );
        return _e;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _ampersand_2(
            _isOdd_1(_k),
            sl.annotateFunction(function () {
              /* Statements */
              return _isEven_1(_n);
            }, []),
          ),
          sl.annotateFunction(function () {
            /* Statements */
            let _e = _hararyGraphEdgeList_2(_hyphenMinus_2(_k, 1n), _n);
            let _m = _solidusSolidus_2(_n, 2n);
            _toDo_3(
              1n,
              _m,
              sl.annotateFunction(function (_i) {
                /* Statements */
                return _addInPlace_2(_e, [_i, _plusSign_2(_i, _m)]);
              }, ["i"]),
            );
            return _e;
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            let _e = _hararyGraphEdgeList_2(_hyphenMinus_2(_k, 1n), _n);
            let _m = _solidusSolidus_2(_k, 2n);
            _toDo_3(
              1n,
              _plusSign_2(_solidusSolidus_2(_hyphenMinus_2(_n, 1n), 2n), 1n),
              sl.annotateFunction(function (_i) {
                /* Statements */
                let _z = _mod_3(
                  _plusSign_2(_i, _solidusSolidus_2(_plusSign_2(_n, 1n), 2n)),
                  _n,
                  1n,
                );
                return _addInPlace_2(_e, [_i, _z]);
              }, ["i"]),
            );
            return _e;
          }, []),
        );
      }, []),
    );
  }, ["k", "n"]),
], [
  ["kingGraph"],
  ["m", "n"],
  "eyA6bSA6biB8CgkJbQoJCS5wYXRoR3JhcGgKCQkuZ3JhcGhQcm9kdWN0KAoJCQluLnBhdGhHcmFwaCwKCQkJJ05vcm1hbCcKCQkpCgl9",
  sl.annotateFunction(function (_m, _n) {
    /* Statements */
    return _graphProduct_3(_pathGraph_1(_m), _pathGraph_1(_n), "Normal");
  }, ["m", "n"]),
], [
  ["kingGraph"],
  ["m"],
  "eyA6bSB8CgkJa2luZ0dyYXBoKG0sIG0pCgl9",
  sl.annotateFunction(function (_m) {
    /* Statements */
    return _kingGraph_2(_m, _m);
  }, ["m"]),
], [
  ["knightGraph"],
  ["m", "n"],
  "eyA6bSA6biB8CgkJbGV0IGQgPSA1LjAuc3FydDsKCQlsZXQgYyA9IHsgOmkgOmogfAoJCQlbaSwgal0KCQl9LnRhYmxlKDFMLnRvKG0pLCAxTC50byhuKSkuY2F0ZW5hdGU7CgkJbGV0IGUgPSBbXTsKCQkxTC50b0RvKG0gKiBuKSB7IDppIHwKCQkJKGkgKyAxTCkudG9EbyhtICogbikgeyA6aiB8CgkJCQlldWNsaWRlYW5EaXN0YW5jZShjW2ldLCBjW2pdKQoJCQkJLmlzVmVyeUNsb3NlKGQpLmlmVHJ1ZSB7CgkJCQkJZS5hZGQhKGkgLS0tIGopCgkJCQl9CgkJCX0KCQl9OwoJCWxldCBnID0gR3JhcGgoWzFMIC4uIG0gKiBuXSwgZSk7CgkJZy52ZXJ0ZXhDb29yZGluYXRlcyA6PSBjOwoJCWcKCX0=",
  sl.annotateFunction(function (_m, _n) {
    /* Statements */
    let _d = _sqrt_1(5.0);
    let _c = _catenate_1(_table_3(
      sl.annotateFunction(function (_i, _j) {
        /* Statements */
        return [_i, _j];
      }, ["i", "j"]),
      _to_2(1n, _m),
      _to_2(1n, _n),
    ));
    let _e = [];
    _toDo_3(
      1n,
      _asterisk_2(_m, _n),
      sl.annotateFunction(function (_i) {
        /* Statements */
        return _toDo_3(
          _plusSign_2(_i, 1n),
          _asterisk_2(_m, _n),
          sl.annotateFunction(function (_j) {
            /* Statements */
            return _ifTrue_2(
              _isVeryClose_2(
                _euclideanDistance_2(_at_2(_c, _i), _at_2(_c, _j)),
                _d,
              ),
              sl.annotateFunction(function () {
                /* Statements */
                return _addInPlace_2(
                  _e,
                  _hyphenMinusHyphenMinusHyphenMinus_2(_i, _j),
                );
              }, []),
            );
          }, ["j"]),
        );
      }, ["i"]),
    );
    let _g = _Graph_2(_listRange_2(1n, _asterisk_2(_m, _n)), _e);
    _vertexCoordinatesMutateInPlace_2(_g, _c);
    return _g;
  }, ["m", "n"]),
], [
  ["knightGraph"],
  ["m"],
  "eyA6bSB8CgkJa25pZ2h0R3JhcGgobSwgbSkKCX0=",
  sl.annotateFunction(function (_m) {
    /* Statements */
    return _knightGraph_2(_m, _m);
  }, ["m"]),
], [
  ["paleyGraph"],
  ["p"],
  "eyA6cCB8CgkJbGV0IHYgPSBbMUwgLi4gcF07CgkJbGV0IGUgPSBbXTsKCQkxTC50b0NvbGxlY3QocCAtIDFMKSB7IDppIHwKCQkJKGkgKyAxTCkudG9Db2xsZWN0KHApIHsgOmogfAoJCQkJaXNRdWFkcmF0aWNSZXNpZHVlKGogLSBpLCBwKS5pZlRydWUgewoJCQkJCWUuYWRkIShpIC0tLSBqKQoJCQkJfQoJCQl9CgkJfTsKCQlHcmFwaCh2LCBlKQoJfQ==",
  sl.annotateFunction(function (_p) {
    /* Statements */
    let _v = _listRange_2(1n, _p);
    let _e = [];
    _toCollect_3(
      1n,
      _hyphenMinus_2(_p, 1n),
      sl.annotateFunction(function (_i) {
        /* Statements */
        return _toCollect_3(
          _plusSign_2(_i, 1n),
          _p,
          sl.annotateFunction(function (_j) {
            /* Statements */
            return _ifTrue_2(
              _isQuadraticResidue_2(_hyphenMinus_2(_j, _i), _p),
              sl.annotateFunction(function () {
                /* Statements */
                return _addInPlace_2(
                  _e,
                  _hyphenMinusHyphenMinusHyphenMinus_2(_i, _j),
                );
              }, []),
            );
          }, ["j"]),
        );
      }, ["i"]),
    );
    return _Graph_2(_v, _e);
  }, ["p"]),
], [
  ["pathGraph"],
  ["self"],
  "eyA6c2VsZiB8CgkJMUwudG9Db2xsZWN0KHNlbGYgLSAxTCkgeyA6ZWFjaCB8CgkJCVtlYWNoLCBlYWNoICsgMUxdCgkJfS5HcmFwaAoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _Graph_1(
      _toCollect_3(
        1n,
        _hyphenMinus_2(_self, 1n),
        sl.annotateFunction(function (_each) {
          /* Statements */
          return [_each, _plusSign_2(_each, 1n)];
        }, ["each"]),
      ),
    );
  }, ["self"]),
], [
  ["petersenGraph"],
  ["n", "k"],
  "eyA6biA6ayB8CgkJKGsgPCAobiAvIDJMKSkuaWYgewoJCQlsZXQgdSA9IFsxTCAuLiBuXTsKCQkJbGV0IHYgPSBbbiArIDFMIC4uIG4gKyBuXTsKCQkJbGV0IGUgPSAxTC50b0NvbGxlY3QobikgeyA6aSB8CgkJCQlsZXQgYSA9IChpICsgMUwpLm1vZChuLCAxTCk7CgkJCQlsZXQgYiA9IChpICsgaykubW9kKG4sIDFMKTsKCQkJCVsKCQkJCQlbdVtpXSwgdVthXV0sCgkJCQkJW3VbaV0sIHZbaV1dLAoJCQkJCVt2W2ldLCB2W2JdXQoJCQkJXQoJCQl9OwoJCQlHcmFwaCh1ICsrIHYsIGUuY2F0ZW5hdGUpCgkJfSB7CgkJCVtuLCBrXS5lcnJvcigncGV0ZXJzZW5HcmFwaDogayA+IG4vMicpCgkJfQoJfQ==",
  sl.annotateFunction(function (_n, _k) {
    /* Statements */
    return _if_3(
      _lessThanSign_2(_k, _solidus_2(_n, 2n)),
      sl.annotateFunction(function () {
        /* Statements */
        let _u = _listRange_2(1n, _n);
        let _v = _listRange_2(_plusSign_2(_n, 1n), _plusSign_2(_n, _n));
        let _e = _toCollect_3(
          1n,
          _n,
          sl.annotateFunction(function (_i) {
            /* Statements */
            let _a = _mod_3(_plusSign_2(_i, 1n), _n, 1n);
            let _b = _mod_3(_plusSign_2(_i, _k), _n, 1n);
            return [[_at_2(_u, _i), _at_2(_u, _a)], [
              _at_2(_u, _i),
              _at_2(_v, _i),
            ], [_at_2(_v, _i), _at_2(_v, _b)]];
          }, ["i"]),
        );
        return _Graph_2(_plusSignPlusSign_2(_u, _v), _catenate_1(_e));
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2([_n, _k], "petersenGraph: k > n/2");
      }, []),
    );
  }, ["n", "k"]),
], [
  ["prismGraph"],
  ["n"],
  "eyA6biB8CgkJcGV0ZXJzZW5HcmFwaChuLCAxTCkKCX0=",
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _petersenGraph_2(_n, 1n);
  }, ["n"]),
], [
  ["ringLatticeGraph"],
  ["n", "k"],
  "eyA6biA6ayB8CgkJay5pc0V2ZW4uaWYgewoJCQlsZXQgbSA9IGsgLy8gMkw7CgkJCWxldCB2ID0gWzFMIC4uIG5dOwoJCQlsZXQgZSA9IHYuY29sbGVjdCB7IDppIHwKCQkJCTFMLnRvQ29sbGVjdChtKSB7IDpqIHwKCQkJCQlbaSwgKGkgKyBqKS5tb2QobiwgMUwpXQoJCQkJfQoJCQl9LmNhdGVuYXRlOwoJCQlHcmFwaCh2LCBlKQoJCX0gewoJCQlbbiwga10uZXJyb3IoJ3JpbmdMYXR0aWNlR3JhcGg6IGsgbm90IGV2ZW4nKQoJCX0KCX0=",
  sl.annotateFunction(function (_n, _k) {
    /* Statements */
    return _if_3(
      _isEven_1(_k),
      sl.annotateFunction(function () {
        /* Statements */
        let _m = _solidusSolidus_2(_k, 2n);
        let _v = _listRange_2(1n, _n);
        let _e = _catenate_1(_collect_2(
          _v,
          sl.annotateFunction(function (_i) {
            /* Statements */
            return _toCollect_3(
              1n,
              _m,
              sl.annotateFunction(function (_j) {
                /* Statements */
                return [_i, _mod_3(_plusSign_2(_i, _j), _n, 1n)];
              }, ["j"]),
            );
          }, ["i"]),
        ));
        return _Graph_2(_v, _e);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2([_n, _k], "ringLatticeGraph: k not even");
      }, []),
    );
  }, ["n", "k"]),
], [
  ["rookGraph"],
  ["m", "n"],
  "eyA6bSA6biB8CgkJbS5jb21wbGV0ZUdyYXBoCgkJLmdyYXBoUHJvZHVjdCgKCQkJbi5jb21wbGV0ZUdyYXBoCgkJKQoJfQ==",
  sl.annotateFunction(function (_m, _n) {
    /* Statements */
    return _graphProduct_2(_completeGraph_1(_m), _completeGraph_1(_n));
  }, ["m", "n"]),
], [
  ["rookGraph"],
  ["m"],
  "eyA6bSB8CgkJcm9va0dyYXBoKG0sIG0pCgl9",
  sl.annotateFunction(function (_m) {
    /* Statements */
    return _rookGraph_2(_m, _m);
  }, ["m"]),
], [
  ["stackedBookGraph"],
  ["m", "n"],
  "eyA6bSA6biB8CgkJKG0gKyAxTCkuc3RhckdyYXBoLmdyYXBoUHJvZHVjdCgKCQkJbi5wYXRoR3JhcGgKCQkpCgl9",
  sl.annotateFunction(function (_m, _n) {
    /* Statements */
    return _graphProduct_2(_starGraph_1(_plusSign_2(_m, 1n)), _pathGraph_1(_n));
  }, ["m", "n"]),
], [
  ["starGraph"],
  ["self"],
  "eyA6c2VsZiB8CgkJMkwudG9Db2xsZWN0KHNlbGYpIHsgOmVhY2ggfAoJCQlbMUwsIGVhY2hdCgkJfS5HcmFwaAoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _Graph_1(
      _toCollect_3(
        2n,
        _self,
        sl.annotateFunction(function (_each) {
          /* Statements */
          return [1n, _each];
        }, ["each"]),
      ),
    );
  }, ["self"]),
], [
  ["wheelGraph"],
  ["self"],
  "eyA6c2VsZiB8CgkJKHNlbGYgPCA0TCkuaWYgewoJCQlzZWxmLmVycm9yKCdJbnRlZ2VyPj53aGVlbEdyYXBoOiBuIDwgNCcpCgkJfSB7CgkJCWxldCBjeWNsZSA9IDJMLnRvQ29sbGVjdChzZWxmKSB7IDplYWNoIHwKCQkJCVtlYWNoLCAoZWFjaCA9IHNlbGYpLmlmIHsgMkwgfSB7IGVhY2ggKyAxTCB9XQoJCQl9OwoJCQlsZXQgc3RhciA9IDJMLnRvQ29sbGVjdChzZWxmKSB7IDplYWNoIHwKCQkJCVsxTCwgZWFjaF0KCQkJfTsKCQkJKGN5Y2xlICsrIHN0YXIpLkdyYXBoCgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _lessThanSign_2(_self, 4n),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "Integer>>wheelGraph: n < 4");
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _cycle = _toCollect_3(
          2n,
          _self,
          sl.annotateFunction(function (_each) {
            /* Statements */
            return [
              _each,
              _if_3(
                _equalsSign_2(_each, _self),
                sl.annotateFunction(function () {
                  /* Statements */
                  return 2n;
                }, []),
                sl.annotateFunction(function () {
                  /* Statements */
                  return _plusSign_2(_each, 1n);
                }, []),
              ),
            ];
          }, ["each"]),
        );
        let _star = _toCollect_3(
          2n,
          _self,
          sl.annotateFunction(function (_each) {
            /* Statements */
            return [1n, _each];
          }, ["each"]),
        );
        return _Graph_1(_plusSignPlusSign_2(_cycle, _star));
      }, []),
    );
  }, ["self"]),
]]);
_declareMethodList_3(["List"], "Graph", [[
  ["canonicalEdgeList"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHZlcnRleExpc3QgPSBzZWxmLmNvbGxlY3RDYXRlbmF0ZSh2ZXJ0ZXhMaXN0LzEpLnVuaXF1ZSg9PSk7CgkJbGV0IHJlbmFtZVRhYmxlID0gdmVydGV4TGlzdC5jb2xsZWN0IHsgOnZlcnRleCB8CgkJCXZlcnRleCAtPiB2ZXJ0ZXhMaXN0LmluZGV4T2YodmVydGV4KQoJCX0uTWFwOwoJCXNlbGYuY29sbGVjdCB7IDplYWNoIHwKCQkJZWFjaC5yZW5hbWUocmVuYW1lVGFibGUpCgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _vertexList = _unique_2(
      _collectCatenate_2(_self, _vertexList_1),
      _equalsSignEqualsSign_2,
    );
    let _renameTable = _Map_1(
      _collect_2(
        _vertexList,
        sl.annotateFunction(function (_vertex) {
          /* Statements */
          return _hyphenMinusGreaterThanSign_2(
            _vertex,
            _indexOf_2(_vertexList, _vertex),
          );
        }, ["vertex"]),
      ),
    );
    return _collect_2(
      _self,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _rename_2(_each, _renameTable);
      }, ["each"]),
    );
  }, ["self"]),
], [
  ["edgeList"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2xsZWN0KEVkZ2UvMSkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _collect_2(_self, _Edge_1);
  }, ["self"]),
], [
  ["gridGraph"],
  ["shape"],
  "eyA6c2hhcGUgfAoJCWxldCBrID0gc2hhcGUucHJvZHVjdDsKCQlsZXQgdiA9IGsuaW90YTsKCQlsZXQgYyA9IDFMLnRvQ29sbGVjdChrKSB7IDppIHwKCQkJc2hhcGUuY2FydGVzaWFuSW5kZXgoaSkKCQl9OwoJCWxldCBlID0gW107CgkJMUwudG9EbyhrKSB7IDppIHwKCQkJKGkgKyAxTCkudG9EbyhrKSB7IDpqIHwKCQkJCSgoY1tqXSAtIGNbaV0pLmFicy5zdW0gPSAxTCkuaWZUcnVlIHsKCQkJCQllLmFkZCEoW2ksIGpdKQoJCQkJfQoJCQl9CgkJfTsKCQlHcmFwaCh2LCBlKQoJfQ==",
  sl.annotateFunction(function (_shape) {
    /* Statements */
    let _k = _product_1(_shape);
    let _v = _iota_1(_k);
    let _c = _toCollect_3(
      1n,
      _k,
      sl.annotateFunction(function (_i) {
        /* Statements */
        return _cartesianIndex_2(_shape, _i);
      }, ["i"]),
    );
    let _e = [];
    _toDo_3(
      1n,
      _k,
      sl.annotateFunction(function (_i) {
        /* Statements */
        return _toDo_3(
          _plusSign_2(_i, 1n),
          _k,
          sl.annotateFunction(function (_j) {
            /* Statements */
            return _ifTrue_2(
              _equalsSign_2(
                _sum_1(_abs_1(_hyphenMinus_2(_at_2(_c, _j), _at_2(_c, _i)))),
                1n,
              ),
              sl.annotateFunction(function () {
                /* Statements */
                return _addInPlace_2(_e, [_i, _j]);
              }, []),
            );
          }, ["j"]),
        );
      }, ["i"]),
    );
    return _Graph_2(_v, _e);
  }, ["shape"]),
], [
  ["torusGraph"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2xsZWN0KAoJCQljeWNsZUdyYXBoLzEKCQkpLnJlZHVjZSgKCQkJZ3JhcGhQcm9kdWN0LzIKCQkpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _reduce_2(_collect_2(_self, _cycleGraph_1), _graphProduct_2);
  }, ["self"]),
]]);
_declareMethodList_3(["Function"], "Graph", [[
  ["edgeCountGraph"],
  ["self/2", "isDirected", "vertexList"],
  "eyA6c2VsZi8yIDppc0RpcmVjdGVkIDp2ZXJ0ZXhMaXN0IHwKCQlsZXQgZWRnZUxpc3QgPSBbXTsKCQlsZXQgdiA9IHZlcnRleExpc3Q7CgkJbGV0IGsgPSB2ZXJ0ZXhMaXN0LnNpemU7CgkJbGV0IGFkZEVkZ2UgPSB7IDppIDpqIHwKCQkJaXNEaXJlY3RlZC5pZiB7CgkJCQllZGdlTGlzdC5hZGQhKHZbaV0gLS0+IHZbal0pCgkJCX0gewoJCQkJKGkgPD0gaikuaWZUcnVlIHsKCQkJCQllZGdlTGlzdC5hZGQhKFt2W2ldLCB2W2pdXSkKCQkJCX0KCQkJfQoJCX07CgkJMUwudG9EbyhrKSB7IDppIHwKCQkJMUwudG9EbyhrKSB7IDpqIHwKCQkJCWxldCBuID0gc2VsZih2W2ldLCB2W2pdKTsKCQkJCW4udGltZXNSZXBlYXQgewoJCQkJCWFkZEVkZ2UoaSwgaikKCQkJCX0KCQkJfQoJCX07CgkJR3JhcGgodmVydGV4TGlzdCwgZWRnZUxpc3QpCgl9",
  sl.annotateFunction(function (_self_2, _isDirected, _vertexList) {
    sl.splArityCheck(
      _self_2,
      2,
      "Function definition: _self_2, _isDirected, _vertexList",
    ); /* Statements */
    let _edgeList = [];
    let _v = _vertexList;
    let _k = _size_1(_vertexList);
    let _addEdge_2 = sl.annotateFunction(function (_i, _j) {
      /* Statements */
      return _if_3(
        _isDirected,
        sl.annotateFunction(function () {
          /* Statements */
          return _addInPlace_2(
            _edgeList,
            _hyphenMinusHyphenMinusGreaterThanSign_2(
              _at_2(_v, _i),
              _at_2(_v, _j),
            ),
          );
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          return _ifTrue_2(
            _lessThanSignEqualsSign_2(_i, _j),
            sl.annotateFunction(function () {
              /* Statements */
              return _addInPlace_2(_edgeList, [_at_2(_v, _i), _at_2(_v, _j)]);
            }, []),
          );
        }, []),
      );
    }, ["i", "j"]);
    sl.splArityCheck(_addEdge_2, 2, "Initializer: _addEdge_2");
    _toDo_3(
      1n,
      _k,
      sl.annotateFunction(function (_i) {
        /* Statements */
        return _toDo_3(
          1n,
          _k,
          sl.annotateFunction(function (_j) {
            /* Statements */
            let _n = _self_2(_at_2(_v, _i), _at_2(_v, _j));
            return _timesRepeat_2(
              _n,
              sl.annotateFunction(function () {
                /* Statements */
                return _addEdge_2(_i, _j);
              }, []),
            );
          }, ["j"]),
        );
      }, ["i"]),
    );
    return _Graph_2(_vertexList, _edgeList);
  }, ["self/2", "isDirected", "vertexList"]),
], [
  ["relationGraph"],
  ["self/2", "isDirected", "vertexList"],
  "eyA6c2VsZi8yIDppc0RpcmVjdGVkIDp2ZXJ0ZXhMaXN0IHwKCQlsZXQgZWRnZUxpc3QgPSBbXTsKCQlsZXQgdiA9IHZlcnRleExpc3Q7CgkJbGV0IGsgPSB2ZXJ0ZXhMaXN0LnNpemU7CgkJbGV0IGFkZEVkZ2UgPSB7IDppIDpqIHwKCQkJaXNEaXJlY3RlZC5pZiB7CgkJCQllZGdlTGlzdC5hZGQhKHZbaV0gLS0+IHZbal0pCgkJCX0gewoJCQkJKGkgPD0gaikuaWZUcnVlIHsKCQkJCQllZGdlTGlzdC5hZGQhKFt2W2ldLCB2W2pdXSkKCQkJCX0KCQkJfQoJCX07CgkJMS50b0RvKGspIHsgOmkgfAoJCQkxLnRvRG8oaykgeyA6aiB8CgkJCQlzZWxmKHZbaV0sIHZbal0pLmlmVHJ1ZSB7CgkJCQkJYWRkRWRnZShpLCBqKQoJCQkJfQoJCQl9CgkJfTsKCQlHcmFwaCh2ZXJ0ZXhMaXN0LCBlZGdlTGlzdCkKCX0=",
  sl.annotateFunction(function (_self_2, _isDirected, _vertexList) {
    sl.splArityCheck(
      _self_2,
      2,
      "Function definition: _self_2, _isDirected, _vertexList",
    ); /* Statements */
    let _edgeList = [];
    let _v = _vertexList;
    let _k = _size_1(_vertexList);
    let _addEdge_2 = sl.annotateFunction(function (_i, _j) {
      /* Statements */
      return _if_3(
        _isDirected,
        sl.annotateFunction(function () {
          /* Statements */
          return _addInPlace_2(
            _edgeList,
            _hyphenMinusHyphenMinusGreaterThanSign_2(
              _at_2(_v, _i),
              _at_2(_v, _j),
            ),
          );
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          return _ifTrue_2(
            _lessThanSignEqualsSign_2(_i, _j),
            sl.annotateFunction(function () {
              /* Statements */
              return _addInPlace_2(_edgeList, [_at_2(_v, _i), _at_2(_v, _j)]);
            }, []),
          );
        }, []),
      );
    }, ["i", "j"]);
    sl.splArityCheck(_addEdge_2, 2, "Initializer: _addEdge_2");
    _toDo_3(
      1n,
      _k,
      sl.annotateFunction(function (_i) {
        /* Statements */
        return _toDo_3(
          1n,
          _k,
          sl.annotateFunction(function (_j) {
            /* Statements */
            return _ifTrue_2(
              _self_2(_at_2(_v, _i), _at_2(_v, _j)),
              sl.annotateFunction(function () {
                /* Statements */
                return _addEdge_2(_i, _j);
              }, []),
            );
          }, ["j"]),
        );
      }, ["i"]),
    );
    return _Graph_2(_vertexList, _edgeList);
  }, ["self/2", "isDirected", "vertexList"]),
]]);
_declareMethodList_3(["List"], "Graph", [[
  ["Graph"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGVkZ2VMaXN0ID0gc2VsZi5lZGdlTGlzdDsKCQlsZXQgdmVydGV4TGlzdCA9IFtdOwoJCWVkZ2VMaXN0LmRvIHsgOmVhY2ggfAoJCQl2ZXJ0ZXhMaXN0LmFkZCEoZWFjaFsxXSk7CgkJCXZlcnRleExpc3QuYWRkIShlYWNoWzJdKQoJCX07CgkJR3JhcGgodmVydGV4TGlzdC51bmlxdWUoPT0pLCBlZGdlTGlzdCkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _edgeList = _edgeList_1(_self);
    let _vertexList = [];
    _do_2(
      _edgeList,
      sl.annotateFunction(function (_each) {
        /* Statements */
        _addInPlace_2(_vertexList, _at_2(_each, 1n));
        return _addInPlace_2(_vertexList, _at_2(_each, 2n));
      }, ["each"]),
    );
    return _Graph_2(_unique_2(_vertexList, _equalsSignEqualsSign_2), _edgeList);
  }, ["self"]),
], [
  ["adjacencyGraph"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc1NxdWFyZU1hdHJpeC5pZiB7CgkJCWxldCBpc0RpcmVjdGVkID0gc2VsZi5pc1N5bW1ldHJpY01hdHJpeC5ub3Q7CgkJCXsgOmkgOmogfAoJCQkJc2VsZltpXVtqXQoJCQl9LmVkZ2VDb3VudEdyYXBoKGlzRGlyZWN0ZWQsIHNlbGYuc2l6ZS5pb3RhKQoJCX0gewoJCQlzZWxmLmVycm9yKCdMaXN0Pj5hZGphY2VuY3lHcmFwaDogbm90IGEgc3F1YXJlIG1hdHJpeCcpCgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isSquareMatrix_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        let _isDirected = _not_1(_isSymmetricMatrix_1(_self));
        return _edgeCountGraph_3(
          sl.annotateFunction(function (_i, _j) {
            /* Statements */
            return _at_2(_at_2(_self, _i), _j);
          }, ["i", "j"]),
          _isDirected,
          _iota_1(_size_1(_self)),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "List>>adjacencyGraph: not a square matrix");
      }, []),
    );
  }, ["self"]),
], [
  ["incidenceGraph"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi50cmFuc3Bvc2UuY29sbGVjdCB7IDplYWNoIHwKCQkJbGV0IGkgPSBlYWNoLmRldGVjdEluZGljZXMoaXNOb25aZXJvLzEpOwoJCQllYWNoLmF0QWxsKGkpLmNhc2VPZigKCQkJCVsKCQkJCQlbMl0gLT4geyBpWzFdIC0tLSBpWzFdIH0sCgkJCQkJWy0yXSAtPiB7IGlbMV0gLS0+IGlbMV0gfSwKCQkJCQlbMSwgMV0gLT4geyBpWzFdIC0tLSBpWzJdIH0sCgkJCQkJWy0xLCAxXSAtPiB7IGlbMV0gLS0+IGlbMl0gfSwKCQkJCQlbMSwgLTFdIC0+IHsgaVsyXSAtLT4gaVsxXSB9CgkJCQldCgkJCSkKCQl9LkdyYXBoCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _Graph_1(
      _collect_2(
        _transpose_1(_self),
        sl.annotateFunction(function (_each) {
          /* Statements */
          let _i = _detectIndices_2(_each, _isNonZero_1);
          return _caseOf_2(_atAll_2(_each, _i), [
            _hyphenMinusGreaterThanSign_2(
              [2n],
              sl.annotateFunction(function () {
                /* Statements */
                return _hyphenMinusHyphenMinusHyphenMinus_2(
                  _at_2(_i, 1n),
                  _at_2(_i, 1n),
                );
              }, []),
            ),
            _hyphenMinusGreaterThanSign_2(
              [-2n],
              sl.annotateFunction(function () {
                /* Statements */
                return _hyphenMinusHyphenMinusGreaterThanSign_2(
                  _at_2(_i, 1n),
                  _at_2(_i, 1n),
                );
              }, []),
            ),
            _hyphenMinusGreaterThanSign_2(
              [1n, 1n],
              sl.annotateFunction(function () {
                /* Statements */
                return _hyphenMinusHyphenMinusHyphenMinus_2(
                  _at_2(_i, 1n),
                  _at_2(_i, 2n),
                );
              }, []),
            ),
            _hyphenMinusGreaterThanSign_2(
              [-1n, 1n],
              sl.annotateFunction(function () {
                /* Statements */
                return _hyphenMinusHyphenMinusGreaterThanSign_2(
                  _at_2(_i, 1n),
                  _at_2(_i, 2n),
                );
              }, []),
            ),
            _hyphenMinusGreaterThanSign_2(
              [1n, -1n],
              sl.annotateFunction(function () {
                /* Statements */
                return _hyphenMinusHyphenMinusGreaterThanSign_2(
                  _at_2(_i, 2n),
                  _at_2(_i, 1n),
                );
              }, []),
            ),
          ]);
        }, ["each"]),
      ),
    );
  }, ["self"]),
], [
  ["kirchhoffGraph"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc1NxdWFyZU1hdHJpeC5pZiB7CgkJCWxldCBpc0RpcmVjdGVkID0gc2VsZi5pc1N5bW1ldHJpY01hdHJpeC5ub3Q7CgkJCXsgOmkgOmogfAoJCQkJKHNlbGZbaV1bal0gPSAtMSkuYm9vbGUKCQkJfS5lZGdlQ291bnRHcmFwaChpc0RpcmVjdGVkLCBzZWxmLnNpemUuaW90YSkKCQl9IHsKCQkJc2VsZi5lcnJvcignTGlzdD4+a2lyY2hob2ZmR3JhcGg6IG5vdCBhIHNxdWFyZSBtYXRyaXgnKQoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isSquareMatrix_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        let _isDirected = _not_1(_isSymmetricMatrix_1(_self));
        return _edgeCountGraph_3(
          sl.annotateFunction(function (_i, _j) {
            /* Statements */
            return _boole_1(_equalsSign_2(_at_2(_at_2(_self, _i), _j), -1n));
          }, ["i", "j"]),
          _isDirected,
          _iota_1(_size_1(_self)),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "List>>kirchhoffGraph: not a square matrix");
      }, []),
    );
  }, ["self"]),
], [
  ["weightedAdjacencyGraph"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IG0gPSBzZWxmLmRlZXBDb2xsZWN0IHsgOmVhY2ggfAoJCQkoZWFjaCA9IEluZmluaXR5KS5pZiB7IDAgfSB7IDEgfQoJCX07CgkJbGV0IGcgPSBtLmFkamFjZW5jeUdyYXBoOwoJCWxldCB3ID0gZy5lZGdlTGlzdC5jb2xsZWN0IHsgOmVhY2ggfAoJCQlsZXQgW2ksIGpdID0gZWFjaDsKCQkJc2VsZltpXVtqXQoJCX07CgkJZy5lZGdlV2VpZ2h0cyEodyk7CgkJZwoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _m = _deepCollect_2(
      _self,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _if_3(
          _equalsSign_2(_each, Infinity),
          sl.annotateFunction(function () {
            /* Statements */
            return 0n;
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return 1n;
          }, []),
        );
      }, ["each"]),
    );
    let _g = _adjacencyGraph_1(_m);
    let _w = _collect_2(
      _edgeList_1(_g),
      sl.annotateFunction(function (_each) {
        /* Statements */
        let __SplVar10 = _assertIsOfSize_2(_each, 2n);
        let _i = _at_2(__SplVar10, 1n);
        let _j = _at_2(__SplVar10, 2n);
        return _at_2(_at_2(_self, _i), _j);
      }, ["each"]),
    );
    _edgeWeightsInPlace_2(_g, _w);
    return _g;
  }, ["self"]),
]]);
_declareMethodList_3(["String"], "Graph", [[
  ["dotLayout"],
  ["dotSource", "outputFormat", "layoutEngine"],
  "eyA6ZG90U291cmNlIDpvdXRwdXRGb3JtYXQgOmxheW91dEVuZ2luZSB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gaW1wb3J0KAoJCQknLi4vaW50ZXJwcmV0ZXIvbGlicmFyaWVzL3Njc3ludGgtd2FzbS1idWlsZHMvbGliL2V4dC9ncmFwaHZpei5qcycKCQkpLnRoZW4oCgkJCWZ1bmN0aW9uICh7IEdyYXBodml6IH0pIHsKCQkJCXJldHVybiBHcmFwaHZpei5sb2FkKCkudGhlbigKCQkJCQlmdW5jdGlvbiAoZ3JhcGh2aXopIHsKCQkJCQkJcmV0dXJuIGdyYXBodml6LmxheW91dCgKCQkJCQkJCV9kb3RTb3VyY2UsCgkJCQkJCQlfb3V0cHV0Rm9ybWF0LAoJCQkJCQkJX2xheW91dEVuZ2luZSwKCQkJCQkJCXt9CgkJCQkJCSk7CgkJCQkJfQoJCQkJKQoJCQl9CgkJKTsKCQk+Cgl9",
  sl.annotateFunction(function (_dotSource, _outputFormat, _layoutEngine) {
    /* Primitive */
    return import(
      "../interpreter/libraries/scsynth-wasm-builds/lib/ext/graphviz.js"
    ).then(
      function ({ Graphviz }) {
        return Graphviz.load().then(
          function (graphviz) {
            return graphviz.layout(
              _dotSource,
              _outputFormat,
              _layoutEngine,
              {},
            );
          },
        );
      },
    );
  }, ["dotSource", "outputFormat", "layoutEngine"]),
], [
  ["namedGraph"],
  ["self"],
  "eyA6c2VsZiB8CgkJc3lzdGVtLm5hbWVkR3JhcGhUYWJsZS5hdElmQWJzZW50KHNlbGYpIHsKCQkJc2VsZi5lcnJvcignbmFtZWRHcmFwaDogdW5rbm93biBncmFwaCcpCgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _atIfAbsent_3(
      _namedGraphTable_1(_system),
      _self,
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "namedGraph: unknown graph");
      }, []),
    );
  }, ["self"]),
]]);
_declareMethodList_3(["@RandomNumberGenerator"], "Graph", [[
  ["randomBernoulliGraph"],
  ["r", "n", "p"],
  "eyA6ciA6biA6cCB8CgkJbGV0IHYgPSBbMUwgLi4gbl07CgkJbGV0IGUgPSBbXTsKCQkxTC50b0RvKG4gLSAxTCkgeyA6aSB8CgkJCShpICsgMUwpLnRvRG8obikgeyA6aiB8CgkJCQkoci5uZXh0UmFuZG9tRmxvYXQgPCBwKS5pZlRydWUgewoJCQkJCWUuYWRkIShbaSwgal0pCgkJCQl9CgkJCX0KCQl9OwoJCUdyYXBoKHYsIGUpCgl9",
  sl.annotateFunction(function (_r, _n, _p) {
    /* Statements */
    let _v = _listRange_2(1n, _n);
    let _e = [];
    _toDo_3(
      1n,
      _hyphenMinus_2(_n, 1n),
      sl.annotateFunction(function (_i) {
        /* Statements */
        return _toDo_3(
          _plusSign_2(_i, 1n),
          _n,
          sl.annotateFunction(function (_j) {
            /* Statements */
            return _ifTrue_2(
              _lessThanSign_2(_nextRandomFloat_1(_r), _p),
              sl.annotateFunction(function () {
                /* Statements */
                return _addInPlace_2(_e, [_i, _j]);
              }, []),
            );
          }, ["j"]),
        );
      }, ["i"]),
    );
    return _Graph_2(_v, _e);
  }, ["r", "n", "p"]),
], [
  ["randomUniformGraph"],
  ["r", "n", "m"],
  "eyA6ciA6biA6bSB8CgkJbGV0IHYgPSBbMUwgLi4gbl07CgkJbGV0IGUgPSBbXTsKCQl7CgkJCWUuc2l6ZSA8IG0KCQl9LndoaWxlVHJ1ZSB7CgkJCWxldCBhID0gci5uZXh0UmFuZG9tU21hbGxJbnRlZ2VyKDFMLCBuKTsKCQkJbGV0IGIgPSByLm5leHRSYW5kb21TbWFsbEludGVnZXIoMUwsIG4pOwoJCQlsZXQgYyA9IFthLCBiXS5zb3J0OwoJCQkoCgkJCQlhICE9IGIgJiB7CgkJCQkJZS5pbmNsdWRlcyhjKS5ub3QKCQkJCX0KCQkJKS5pZlRydWUgewoJCQkJZS5hZGQhKGMpCgkJCX0KCQl9OwoJCUdyYXBoKHYsIGUpCgl9",
  sl.annotateFunction(function (_r, _n, _m) {
    /* Statements */
    let _v = _listRange_2(1n, _n);
    let _e = [];
    _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _lessThanSign_2(_size_1(_e), _m);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _a = _nextRandomSmallInteger_3(_r, 1n, _n);
        let _b = _nextRandomSmallInteger_3(_r, 1n, _n);
        let _c = _sort_1([_a, _b]);
        return _ifTrue_2(
          _ampersand_2(
            _exclamationMarkEqualsSign_2(_a, _b),
            sl.annotateFunction(function () {
              /* Statements */
              return _not_1(_includes_2(_e, _c));
            }, []),
          ),
          sl.annotateFunction(function () {
            /* Statements */
            return _addInPlace_2(_e, _c);
          }, []),
        );
      }, []),
    );
    return _Graph_2(_v, _e);
  }, ["r", "n", "m"]),
], [
  ["wattsStrogatzModel"],
  ["r", "n", "k", "beta"],
  "eyA6ciA6biA6ayA6YmV0YSB8CgkJbGV0IG0gPSBrIC8gMjsKCQlsZXQgdiA9IFsxTCAuLiBuXTsKCQlsZXQgZSA9IFtdOwoJCXYuZG8geyA6aSB8CgkJCTFMLnRvRG8obSkgeyA6aiB8CgkJCQlsZXQgeCA9IHIucmFuZG9tQm9vbGVhbihiZXRhLCBbXSkuaWYgewoJCQkJCWxldCB6ID0gbmlsOwoJCQkJCXsKCQkJCQkJei5pc05pbAoJCQkJCX0ud2hpbGVUcnVlIHsKCQkJCQkJbGV0IHkgPSByLnJhbmRvbVNtYWxsSW50ZWdlcihbMUwgbl0sIFtdKTsKCQkJCQkJeiA6PSBpIC0tLSB5OwoJCQkJCQkoCgkJCQkJCQl6LmlzU2VsZkxvb3AgfCB7CgkJCQkJCQkJZS5hbnlTYXRpc2Z5IHsgOmVhY2ggfAoJCQkJCQkJCQllYWNoLm1hdGNoZXNFZGdlKHopCgkJCQkJCQkJfQoJCQkJCQkJfQoJCQkJCQkpLmlmVHJ1ZSB7CgkJCQkJCQl6IDo9IG5pbAoJCQkJCQl9CgkJCQkJfTsKCQkJCQl6CgkJCQl9IHsKCQkJCQlpIC0tLSAoaSArIGopLm1vZChuLCAxTCkKCQkJCX07CgkJCQllLmFkZCEoeCkKCQkJfQoJCX07CgkJR3JhcGgodiwgZSkKCX0=",
  sl.annotateFunction(function (_r, _n, _k, _beta) {
    /* Statements */
    let _m = _solidus_2(_k, 2n);
    let _v = _listRange_2(1n, _n);
    let _e = [];
    _do_2(
      _v,
      sl.annotateFunction(function (_i) {
        /* Statements */
        return _toDo_3(
          1n,
          _m,
          sl.annotateFunction(function (_j) {
            /* Statements */
            let _x = _if_3(
              _randomBoolean_3(_r, _beta, []),
              sl.annotateFunction(function () {
                /* Statements */
                let _z = null;
                _whileTrue_2(
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _isNil_1(_z);
                  }, []),
                  sl.annotateFunction(function () {
                    /* Statements */
                    let _y = _randomSmallInteger_3(_r, [1n, _n], []);
                    _z = _hyphenMinusHyphenMinusHyphenMinus_2(_i, _y);
                    return _ifTrue_2(
                      _verticalLine_2(
                        _isSelfLoop_1(_z),
                        sl.annotateFunction(function () {
                          /* Statements */
                          return _anySatisfy_2(
                            _e,
                            sl.annotateFunction(function (_each) {
                              /* Statements */
                              return _matchesEdge_2(_each, _z);
                            }, ["each"]),
                          );
                        }, []),
                      ),
                      sl.annotateFunction(function () {
                        /* Statements */
                        return _z = null;
                      }, []),
                    );
                  }, []),
                );
                return _z;
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                return _hyphenMinusHyphenMinusHyphenMinus_2(
                  _i,
                  _mod_3(_plusSign_2(_i, _j), _n, 1n),
                );
              }, []),
            );
            return _addInPlace_2(_e, _x);
          }, ["j"]),
        );
      }, ["i"]),
    );
    return _Graph_2(_v, _e);
  }, ["r", "n", "k", "beta"]),
]]);
_declareMethodList_3(["System"], "Graph", [[
  ["namedGraphTable"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jYWNoZWQoJ05hbWVkR3JhcGhUYWJsZScpIHsKCQkJKAoJCQkJJ0NsZWJzY2hHcmFwaCc6IEdyYXBoKAoJCQkJCVsxIC4uIDE2XSwKCQkJCQlbCgkJCQkJCTEgMzsgMSA1OyAxIDc7IDEgMTA7IDEgMTM7IDIgNTsgMiA2OyAyIDg7IDIgMTA7IDIgMTQ7IDMgNDsgMyA2OyAzIDE0OyAzIDE1OwoJCQkJCQk0IDU7IDQgODsgNCA5OyA0IDE2OyA1IDExOyA1IDEyOyA2IDc7IDYgOTsgNiAxMjsgNyA4OyA3IDExOyA3IDE2OyA4IDEzOyA4IDE1OwoJCQkJCQk5IDEwOyA5IDExOyA5IDEzOyAxMCAxNTsgMTAgMTY7IDExIDE0OyAxMSAxNTsgMTIgMTM7IDEyIDE1OyAxMiAxNjsgMTMgMTQ7IDE0IDE2CgkJCQkJXQoJCQkJKSwKCQkJCSdDb3hldGVyR3JhcGgnOiBHcmFwaCgKCQkJCQlbMSAuLiA4NF0sCgkJCQkJWwoJCQkJCQkxIDI7IDEgMzsgMSA0OwoJCQkJCQkyIDM7IDIgNDA7CgkJCQkJCTMgNzA7CgkJCQkJCTQgNTsgNCA2OwoJCQkJCQk1IDY7IDUgNzsKCQkJCQkJNiAyMjsKCQkJCQkJNyA4OyA3IDk7CgkJCQkJCTggOTsgOCAxMDsKCQkJCQkJOSA4MjsKCQkJCQkJMTAgMTE7IDEwIDEyOwoJCQkJCQkxMSAxMjsgMTEgMTM7CgkJCQkJCTEyIDc5OwoJCQkJCQkxMyAxNDsgMTMgMTU7CgkJCQkJCTE0IDE1OyAxNCAxNjsKCQkJCQkJMTUgNzY7CgkJCQkJCTE2IDE3OyAxNiAxODsKCQkJCQkJMTcgMTg7IDE3IDE5OwoJCQkJCQkxOCA0OTsKCQkJCQkJMTkgMjA7IDE5IDIxOwoJCQkJCQkyMCAyMTsgMjAgMjM7CgkJCQkJCTIxIDczOwoJCQkJCQkyMiAyMzsgMjIgMjQ7CgkJCQkJCTIzIDI0OwoJCQkJCQkyNCAyNTsKCQkJCQkJMjUgMjY7IDI1IDI3OwoJCQkJCQkyNiAyNzsgMjYgMjg7CgkJCQkJCTI3IDY0OwoJCQkJCQkyOCAyOTsgMjggMzA7CgkJCQkJCTI5IDMwOyAyOSAzMTsKCQkJCQkJMzAgNDY7CgkJCQkJCTMxIDMyOyAzMSAzMzsKCQkJCQkJMzIgMzM7IDMyIDM0OwoJCQkJCQkzMyA4MzsKCQkJCQkJMzQgMzU7IDM0IDM2OwoJCQkJCQkzNSAzNjsgMzUgMzc7CgkJCQkJCTM2IDc3OwoJCQkJCQkzNyAzODsgMzcgMzk7CgkJCQkJCTM4IDM5OyAzOCA0MTsKCQkJCQkJMzkgNzQ7CgkJCQkJCTQwIDQxOyA0MCA0MjsKCQkJCQkJNDEgNDI7CgkJCQkJCTQyIDQzOwoJCQkJCQk0MyA0NDsgNDMgNDU7CgkJCQkJCTQ0IDQ1OyA0NCA0NzsKCQkJCQkJNDUgODA7CgkJCQkJCTQ2IDQ3OyA0NiA0ODsKCQkJCQkJNDcgNDg7IDQ4IDUwOwoJCQkJCQk0OSA1MDsgNDkgNTE7CgkJCQkJCTUwIDUxOwoJCQkJCQk1MSA1MjsKCQkJCQkJNTIgNTM7IDUyIDU0OwoJCQkJCQk1MyA1NDsgNTMgNTU7CgkJCQkJCTU0IDcxOwoJCQkJCQk1NSA1NjsgNTUgNTc7CgkJCQkJCTU2IDU3OyA1NiA1ODsKCQkJCQkJNTcgODQ7CgkJCQkJCTU4IDU5OyA1OCA2MDsKCQkJCQkJNTkgNjA7IDU5IDYxOwoJCQkJCQk2MCA3NTsKCQkJCQkJNjEgNjI7IDYxIDYzOwoJCQkJCQk2MiA2MzsgNjIgNjU7CgkJCQkJCTYzIDgxOwoJCQkJCQk2NCA2NTsgNjQgNjY7CgkJCQkJCTY1IDY2OwoJCQkJCQk2NiA2NzsKCQkJCQkJNjcgNjg7IDY3IDY5OwoJCQkJCQk2OCA2OTsgNjggNzI7CgkJCQkJCTY5IDc4OwoJCQkJCQk3MCA3MTsgNzAgNzI7CgkJCQkJCTcxIDcyOwoJCQkJCQk3MyA3NDsgNzMgNzU7CgkJCQkJCTc0IDc1OwoJCQkJCQk3NiA3NzsgNzYgNzg7CgkJCQkJCTc3IDc4OwoJCQkJCQk3OSA4MDsgNzkgODE7CgkJCQkJCTgwIDgxOwoJCQkJCQk4MiA4MzsgODIgODQ7CgkJCQkJCTgzIDg0CgkJCQkJXQoJCQkJKSwKCQkJCSdHb2xkbmVySGFyYXJ5R3JhcGgnOiBHcmFwaCgKCQkJCQlbMSAuLiAxMV0sCgkJCQkJWwoJCQkJCQkxIDI7IDEgMzsgMSA0OyAxIDU7IDEgNzsgMSA4OyAxIDEwOyAxIDExOwoJCQkJCQkyIDM7IDIgNDsgMiA2OyAyIDc7IDIgOTsgMiAxMDsgMiAxMTsgMyA0OyA0IDU7IDQgNjsgNCA3OwoJCQkJCQk1IDc7IDYgNzsgNyA4OyA3IDk7IDcgMTA7IDggMTA7IDkgMTA7IDEwIDExCgkJCQkJXQoJCQkJKSwKCQkJCSdEZXNhcmd1ZXNHcmFwaCc6IDEwLnBldGVyc2VuR3JhcGgoMyksCgkJCQknRHVyZXJHcmFwaCc6IDYucGV0ZXJzZW5HcmFwaCgyKSwKCQkJCSdIZWF3b29kR3JhcGgnOiBHcmFwaCgKCQkJCQlbMSAuLiAxNF0sCgkJCQkJWwoJCQkJCQkxIDI7IDEgNjsgMSAxNDsKCQkJCQkJMiAzOyAyIDExOwoJCQkJCQkzIDQ7IDMgODsKCQkJCQkJNCA1OyA0IDEzOwoJCQkJCQk1IDY7IDUgMTA7CgkJCQkJCTYgNzsgNyA4OyA3IDEyOwoJCQkJCQk4IDk7IDkgMTA7IDkgMTQ7CgkJCQkJCTEwIDExOwoJCQkJCQkxMSAxMjsKCQkJCQkJMTIgMTM7CgkJCQkJCTEzIDE0CgkJCQkJXQoJCQkJKSwKCQkJCSdIZXJzY2hlbEdyYXBoJzogR3JhcGgoCgkJCQkJWzEgLi4gMTFdLAoJCQkJCVsKCQkJCQkJMSAzOyAxIDQ7IDEgNTsgMSA2OyAyIDM7IDIgNDsgMiA3OyAyIDg7IDMgMTE7IDQgMTA7CgkJCQkJCTUgOTsgNSAxMDsgNiA5OyA2IDExOyA3IDk7IDcgMTA7IDggOTsgOCAxMQoJCQkJCV0KCQkJCSksCgkJCQknT3dlbnNHcmFwaCc6IEdyYXBoKAoJCQkJCVsxIC4uIDc2XSwKCQkJCQlbCgkJCQkJCTEgMTM7IDEgMTY7IDEgMzc7IDEgNDA7IDEgNTI7IDIgMTE7IDIgMjM7IDIgNDc7IDIgNzE7IDIgNzY7CgkJCQkJCTMgMTY7IDMgMjU7IDMgMzU7IDMgNjE7IDMgNjQ7IDQgNDA7IDQgNDk7IDQgNTI7IDQgNjQ7IDQgNzY7CgkJCQkJCTUgNjsgNSA3OyA1IDg7IDUgOTsgNSAxMDsgNiA3OyA2IDg7IDYgMTQ7IDYgMTU7CgkJCQkJCTcgOTsgNyAxMjsgNyAxNDsgOCAxMDsgOCAxMzsgOCAxNTsKCQkJCQkJOSAxMDsgOSAxMTsgOSAxMjsgMTAgMTE7IDEwIDEzOwoJCQkJCQkxMSAxMjsgMTEgMTM7IDEyIDE0OyAxMiAxNjsKCQkJCQkJMTMgMTU7IDE0IDE1OyAxNCAxNjsKCQkJCQkJMTUgMTY7CgkJCQkJCTE3IDE4OyAxNyAxOTsgMTcgMjA7IDE3IDIxOyAxNyAyMjsgMTggMTk7IDE4IDIwOyAxOCAyNjsgMTggMjc7CgkJCQkJCTE5IDIxOyAxOSAyNDsgMTkgMjY7IDIwIDIyOyAyMCAyNTsgMjAgMjc7CgkJCQkJCTIxIDIyOyAyMSAyMzsgMjEgMjQ7IDIyIDIzOyAyMiAyNTsKCQkJCQkJMjMgMjQ7IDIzIDI1OyAyNCAyNjsgMjQgMjg7IDI1IDI3OyAyNiAyNzsgMjYgMjg7CgkJCQkJCTI3IDI4OyAyOCA1OTsgMjggNzM7CgkJCQkJCTI5IDMwOyAyOSAzMTsgMjkgMzI7IDI5IDMzOyAyOSAzNDsgMzAgMzE7IDMwIDMyOyAzMCAzODsgMzAgMzk7CgkJCQkJCTMxIDMzOyAzMSAzNjsgMzEgMzg7IDMyIDM0OyAzMiAzNzsgMzIgMzk7CgkJCQkJCTMzIDM0OyAzMyAzNTsgMzMgMzY7IDM0IDM1OyAzNCAzNzsKCQkJCQkJMzUgMzY7IDM1IDM3OyAzNiAzODsgMzYgNDA7CgkJCQkJCTM3IDM5OyAzOCAzOTsgMzggNDA7CgkJCQkJCTM5IDQwOyA0MSA0MjsgNDEgNDM7IDQxIDQ0OyA0MSA0NTsgNDEgNDY7IDQyIDQzOyA0MiA0NDsgNDIgNTA7IDQyIDUxOwoJCQkJCQk0MyA0NTsgNDMgNDg7IDQzIDUwOyA0NCA0NjsgNDQgNDk7IDQ0IDUxOwoJCQkJCQk0NSA0NjsgNDUgNDc7IDQ1IDQ4OyA0NiA0NzsgNDYgNDk7CgkJCQkJCTQ3IDQ4OyA0NyA0OTsgNDggNTA7IDQ4IDUyOyA0OSA1MTsgNTAgNTE7IDUwIDUyOwoJCQkJCQk1MSA1MjsgNTMgNTQ7IDUzIDU1OyA1MyA1NjsgNTMgNTc7IDUzIDU4OyA1NCA1NTsgNTQgNTY7IDU0IDYyOyA1NCA2MzsKCQkJCQkJNTUgNTc7IDU1IDYwOyA1NSA2MjsgNTYgNTg7IDU2IDYxOyA1NiA2MzsKCQkJCQkJNTcgNTg7IDU3IDU5OyA1NyA2MDsgNTggNTk7IDU4IDYxOyA1OSA2MDsgNTkgNjE7IDYwIDYyOyA2MCA2NDsKCQkJCQkJNjEgNjM7IDYyIDYzOyA2MiA2NDsgNjMgNjQ7CgkJCQkJCTY1IDY2OyA2NSA2NzsgNjUgNjg7IDY1IDY5OyA2NSA3MDsgNjYgNjc7IDY2IDY4OyA2NiA3NDsgNjYgNzU7CgkJCQkJCTY3IDY5OyA2NyA3MjsgNjcgNzQ7IDY4IDcwOyA2OCA3MzsgNjggNzU7CgkJCQkJCTY5IDcwOyA2OSA3MTsgNjkgNzI7IDcwIDcxOyA3MCA3MzsgNzEgNzI7IDcxIDczOyA3MiA3NDsgNzIgNzY7CgkJCQkJCTczIDc1OyA3NCA3NTsgNzQgNzY7IDc1IDc2CgkJCQkJXQoJCQkJKSwKCQkJCSdQZXRlcnNlbkdyYXBoJzogcGV0ZXJzZW5HcmFwaCg1LCAyKSwKCQkJCSdTaHJpa2hhbmRlR3JhcGgnOiBHcmFwaCgKCQkJCQlbMSAuLiAxNl0sCgkJCQkJWwoJCQkJCQkxIDI7IDEgMzsgMSA0OyAxIDU7IDEgNjsgMSA3OwoJCQkJCQkyIDM7IDIgNzsgMiA4OyAyIDk7IDIgMTA7CgkJCQkJCTMgNDsgMyA4OyAzIDExOyAzIDEyOwoJCQkJCQk0IDY7IDQgMTE7IDQgMTM7IDQgMTQ7CgkJCQkJCTUgNjsgNSA3OyA1IDEyOyA1IDE1OyA1IDE2OwoJCQkJCQk2IDk7IDYgMTM7IDYgMTU7CgkJCQkJCTcgMTA7IDcgMTQ7IDcgMTY7CgkJCQkJCTggOTsgOCAxMjsgOCAxMzsgOCAxNjsKCQkJCQkJOSAxMDsgOSAxMzsgOSAxNTsKCQkJCQkJMTAgMTE7IDEwIDE0OyAxMCAxNTsKCQkJCQkJMTEgMTI7IDExIDE0OyAxMSAxNTsKCQkJCQkJMTIgMTU7IDEyIDE2OwoJCQkJCQkxMyAxNDsgMTMgMTY7CgkJCQkJCTE0IDE2CgkJCQkJXQoJCQkJKSwKCQkJCSdUaWV0emVHcmFwaCc6IEdyYXBoKAoJCQkJCVsxIC4uIDEyXSwKCQkJCQlbCgkJCQkJCTEgMjsgMSA5OyAxIDEwOyAyIDM7IDIgNjsgMyA0OyAzIDg7IDQgNTsgNCAxMTsgNSA2OyA1IDk7CgkJCQkJCTYgNzsgNyA4OyA3IDEyOyA4IDk7IDEwIDExOyAxMCAxMjsgMTEgMTIKCQkJCQldCgkJCQkpLAoJCQkJJ1R1dHRlR3JhcGgnOiBHcmFwaCgKCQkJCQlbMSAuLiA0Nl0sCgkJCQkJWwoJCQkJCQkxIDExOyAxIDEyOyAxIDEzOyAyIDM7IDIgODsgMiAyMDsgMyA0OyAzIDQyOyA0IDU7IDQgMjg7CgkJCQkJCTUgNjsgNSAzNDsgNiA3OyA2IDQ2OyA3IDEwOyA3IDMwOyA4IDk7IDggMjI7CgkJCQkJCTkgMTA7IDkgMjM7IDEwIDI1OyAxMSAxNDsgMTEgMTU7IDEyIDI3OyAxMiAyOTsKCQkJCQkJMTMgMzE7IDEzIDMyOyAxNCAxNjsgMTQgMjI7IDE1IDE2OyAxNSAxOTsgMTYgMTc7CgkJCQkJCTE3IDE4OyAxNyAyMTsgMTggMTk7IDE4IDI0OyAxOSAyNTsgMjAgMjY7IDIwIDQxOwoJCQkJCQkyMSAyMjsgMjEgMjM7IDIzIDI0OyAyNCAyNTsKCQkJCQkJMjYgMjc7IDI2IDM5OyAyNyAzNTsgMjggMjk7IDI4IDQwOwoJCQkJCQkyOSAzNTsgMzAgMzE7IDMwIDQ1OyAzMSAzNjsgMzIgMzM7IDMyIDM2OwoJCQkJCQkzMyAzNDsgMzMgNDM7IDM0IDQ0OyAzNSAzNzsgMzYgMzg7CgkJCQkJCTM3IDM5OyAzNyA0MDsgMzggNDM7IDM4IDQ1OyAzOSA0MTsgNDAgNDI7CgkJCQkJCTQxIDQyOyA0MyA0NDsgNDQgNDY7CgkJCQkJCTQ1IDQ2CgkJCQkJXQoJCQkJKSwKCQkJCSdUdXR0ZVRocmVlRWlnaHRDYWdlR3JhcGgnOiBHcmFwaCgKCQkJCQlbMSAuLiAzMF0sCgkJCQkJWwoJCQkJCQkxIDI7IDEgMTQ7IDEgMzA7CgkJCQkJCTIgMzsgMiAxOTsKCQkJCQkJMyA0OyAzIDI0OwoJCQkJCQk0IDU7IDQgMTE7CgkJCQkJCTUgNjsgNSAyODsKCQkJCQkJNiA3OyA2IDE1OwoJCQkJCQk3IDg7IDcgMjA7CgkJCQkJCTggOTsgOCAyNTsKCQkJCQkJOSAxMDsgOSAzMDsKCQkJCQkJMTAgMTE7IDEwIDE3OwoJCQkJCQkxMSAxMjsKCQkJCQkJMTIgMTM7IDEyIDIxOwoJCQkJCQkxMyAxNDsgMTMgMjY7CgkJCQkJCTE0IDE1OwoJCQkJCQkxNSAxNjsKCQkJCQkJMTYgMTc7IDE2IDIzOwoJCQkJCQkxNyAxODsKCQkJCQkJMTggMTk7IDE4IDI3OwoJCQkJCQkxOSAyMDsKCQkJCQkJMjAgMjE7CgkJCQkJCTIxIDIyOwoJCQkJCQkyMiAyMzsgMjIgMjk7CgkJCQkJCTIzIDI0OwoJCQkJCQkyNCAyNTsKCQkJCQkJMjUgMjY7CgkJCQkJCTI2IDI3OwoJCQkJCQkyNyAyODsKCQkJCQkJMjggMjk7CgkJCQkJCTI5IDMwCgkJCQkJXQoJCQkJKQoJCQkpCgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _cached_3(
      _self,
      "NamedGraphTable",
      sl.annotateFunction(function () {
        /* Statements */
        return _Record_1([
          [
            "ClebschGraph",
            _Graph_2(_listRange_2(1n, 16n), [
              [1n, 3n],
              [1n, 5n],
              [1n, 7n],
              [1n, 10n],
              [1n, 13n],
              [2n, 5n],
              [2n, 6n],
              [2n, 8n],
              [2n, 10n],
              [2n, 14n],
              [3n, 4n],
              [3n, 6n],
              [3n, 14n],
              [3n, 15n],
              [4n, 5n],
              [4n, 8n],
              [4n, 9n],
              [4n, 16n],
              [5n, 11n],
              [5n, 12n],
              [6n, 7n],
              [6n, 9n],
              [6n, 12n],
              [7n, 8n],
              [7n, 11n],
              [7n, 16n],
              [8n, 13n],
              [8n, 15n],
              [9n, 10n],
              [9n, 11n],
              [9n, 13n],
              [10n, 15n],
              [10n, 16n],
              [11n, 14n],
              [11n, 15n],
              [12n, 13n],
              [12n, 15n],
              [12n, 16n],
              [13n, 14n],
              [14n, 16n],
            ]),
          ],
          [
            "CoxeterGraph",
            _Graph_2(_listRange_2(1n, 84n), [
              [1n, 2n],
              [1n, 3n],
              [1n, 4n],
              [2n, 3n],
              [2n, 40n],
              [3n, 70n],
              [4n, 5n],
              [4n, 6n],
              [5n, 6n],
              [5n, 7n],
              [6n, 22n],
              [7n, 8n],
              [7n, 9n],
              [8n, 9n],
              [8n, 10n],
              [9n, 82n],
              [10n, 11n],
              [10n, 12n],
              [11n, 12n],
              [11n, 13n],
              [12n, 79n],
              [13n, 14n],
              [13n, 15n],
              [14n, 15n],
              [14n, 16n],
              [15n, 76n],
              [16n, 17n],
              [16n, 18n],
              [17n, 18n],
              [17n, 19n],
              [18n, 49n],
              [19n, 20n],
              [19n, 21n],
              [20n, 21n],
              [20n, 23n],
              [21n, 73n],
              [22n, 23n],
              [22n, 24n],
              [23n, 24n],
              [24n, 25n],
              [25n, 26n],
              [25n, 27n],
              [26n, 27n],
              [26n, 28n],
              [27n, 64n],
              [28n, 29n],
              [28n, 30n],
              [29n, 30n],
              [29n, 31n],
              [30n, 46n],
              [31n, 32n],
              [31n, 33n],
              [32n, 33n],
              [32n, 34n],
              [33n, 83n],
              [34n, 35n],
              [34n, 36n],
              [35n, 36n],
              [35n, 37n],
              [36n, 77n],
              [37n, 38n],
              [37n, 39n],
              [38n, 39n],
              [38n, 41n],
              [39n, 74n],
              [40n, 41n],
              [40n, 42n],
              [41n, 42n],
              [42n, 43n],
              [43n, 44n],
              [43n, 45n],
              [44n, 45n],
              [44n, 47n],
              [45n, 80n],
              [46n, 47n],
              [46n, 48n],
              [47n, 48n],
              [48n, 50n],
              [49n, 50n],
              [49n, 51n],
              [50n, 51n],
              [51n, 52n],
              [52n, 53n],
              [52n, 54n],
              [53n, 54n],
              [53n, 55n],
              [54n, 71n],
              [55n, 56n],
              [55n, 57n],
              [56n, 57n],
              [56n, 58n],
              [57n, 84n],
              [58n, 59n],
              [58n, 60n],
              [59n, 60n],
              [59n, 61n],
              [60n, 75n],
              [61n, 62n],
              [61n, 63n],
              [62n, 63n],
              [62n, 65n],
              [63n, 81n],
              [64n, 65n],
              [64n, 66n],
              [65n, 66n],
              [66n, 67n],
              [67n, 68n],
              [67n, 69n],
              [68n, 69n],
              [68n, 72n],
              [69n, 78n],
              [70n, 71n],
              [70n, 72n],
              [71n, 72n],
              [73n, 74n],
              [73n, 75n],
              [74n, 75n],
              [76n, 77n],
              [76n, 78n],
              [77n, 78n],
              [79n, 80n],
              [79n, 81n],
              [80n, 81n],
              [82n, 83n],
              [82n, 84n],
              [83n, 84n],
            ]),
          ],
          [
            "GoldnerHararyGraph",
            _Graph_2(_listRange_2(1n, 11n), [
              [1n, 2n],
              [1n, 3n],
              [1n, 4n],
              [1n, 5n],
              [1n, 7n],
              [1n, 8n],
              [1n, 10n],
              [1n, 11n],
              [2n, 3n],
              [2n, 4n],
              [2n, 6n],
              [2n, 7n],
              [2n, 9n],
              [2n, 10n],
              [2n, 11n],
              [3n, 4n],
              [4n, 5n],
              [4n, 6n],
              [4n, 7n],
              [5n, 7n],
              [6n, 7n],
              [7n, 8n],
              [7n, 9n],
              [7n, 10n],
              [8n, 10n],
              [9n, 10n],
              [10n, 11n],
            ]),
          ],
          ["DesarguesGraph", _petersenGraph_2(10n, 3n)],
          ["DurerGraph", _petersenGraph_2(6n, 2n)],
          [
            "HeawoodGraph",
            _Graph_2(_listRange_2(1n, 14n), [
              [1n, 2n],
              [1n, 6n],
              [1n, 14n],
              [2n, 3n],
              [2n, 11n],
              [3n, 4n],
              [3n, 8n],
              [4n, 5n],
              [4n, 13n],
              [5n, 6n],
              [5n, 10n],
              [6n, 7n],
              [7n, 8n],
              [7n, 12n],
              [8n, 9n],
              [9n, 10n],
              [9n, 14n],
              [10n, 11n],
              [11n, 12n],
              [12n, 13n],
              [13n, 14n],
            ]),
          ],
          [
            "HerschelGraph",
            _Graph_2(_listRange_2(1n, 11n), [
              [1n, 3n],
              [1n, 4n],
              [1n, 5n],
              [1n, 6n],
              [2n, 3n],
              [2n, 4n],
              [2n, 7n],
              [2n, 8n],
              [3n, 11n],
              [4n, 10n],
              [5n, 9n],
              [5n, 10n],
              [6n, 9n],
              [6n, 11n],
              [7n, 9n],
              [7n, 10n],
              [8n, 9n],
              [8n, 11n],
            ]),
          ],
          [
            "OwensGraph",
            _Graph_2(_listRange_2(1n, 76n), [
              [1n, 13n],
              [1n, 16n],
              [1n, 37n],
              [1n, 40n],
              [1n, 52n],
              [2n, 11n],
              [2n, 23n],
              [2n, 47n],
              [2n, 71n],
              [2n, 76n],
              [3n, 16n],
              [3n, 25n],
              [3n, 35n],
              [3n, 61n],
              [3n, 64n],
              [4n, 40n],
              [4n, 49n],
              [4n, 52n],
              [4n, 64n],
              [4n, 76n],
              [5n, 6n],
              [5n, 7n],
              [5n, 8n],
              [5n, 9n],
              [5n, 10n],
              [6n, 7n],
              [6n, 8n],
              [6n, 14n],
              [6n, 15n],
              [7n, 9n],
              [7n, 12n],
              [7n, 14n],
              [8n, 10n],
              [8n, 13n],
              [8n, 15n],
              [9n, 10n],
              [9n, 11n],
              [9n, 12n],
              [10n, 11n],
              [10n, 13n],
              [11n, 12n],
              [11n, 13n],
              [12n, 14n],
              [12n, 16n],
              [13n, 15n],
              [14n, 15n],
              [14n, 16n],
              [15n, 16n],
              [17n, 18n],
              [17n, 19n],
              [17n, 20n],
              [17n, 21n],
              [17n, 22n],
              [18n, 19n],
              [18n, 20n],
              [18n, 26n],
              [18n, 27n],
              [19n, 21n],
              [19n, 24n],
              [19n, 26n],
              [20n, 22n],
              [20n, 25n],
              [20n, 27n],
              [21n, 22n],
              [21n, 23n],
              [21n, 24n],
              [22n, 23n],
              [22n, 25n],
              [23n, 24n],
              [23n, 25n],
              [24n, 26n],
              [24n, 28n],
              [25n, 27n],
              [26n, 27n],
              [26n, 28n],
              [27n, 28n],
              [28n, 59n],
              [28n, 73n],
              [29n, 30n],
              [29n, 31n],
              [29n, 32n],
              [29n, 33n],
              [29n, 34n],
              [30n, 31n],
              [30n, 32n],
              [30n, 38n],
              [30n, 39n],
              [31n, 33n],
              [31n, 36n],
              [31n, 38n],
              [32n, 34n],
              [32n, 37n],
              [32n, 39n],
              [33n, 34n],
              [33n, 35n],
              [33n, 36n],
              [34n, 35n],
              [34n, 37n],
              [35n, 36n],
              [35n, 37n],
              [36n, 38n],
              [36n, 40n],
              [37n, 39n],
              [38n, 39n],
              [38n, 40n],
              [39n, 40n],
              [41n, 42n],
              [41n, 43n],
              [41n, 44n],
              [41n, 45n],
              [41n, 46n],
              [42n, 43n],
              [42n, 44n],
              [42n, 50n],
              [42n, 51n],
              [43n, 45n],
              [43n, 48n],
              [43n, 50n],
              [44n, 46n],
              [44n, 49n],
              [44n, 51n],
              [45n, 46n],
              [45n, 47n],
              [45n, 48n],
              [46n, 47n],
              [46n, 49n],
              [47n, 48n],
              [47n, 49n],
              [48n, 50n],
              [48n, 52n],
              [49n, 51n],
              [50n, 51n],
              [50n, 52n],
              [51n, 52n],
              [53n, 54n],
              [53n, 55n],
              [53n, 56n],
              [53n, 57n],
              [53n, 58n],
              [54n, 55n],
              [54n, 56n],
              [54n, 62n],
              [54n, 63n],
              [55n, 57n],
              [55n, 60n],
              [55n, 62n],
              [56n, 58n],
              [56n, 61n],
              [56n, 63n],
              [57n, 58n],
              [57n, 59n],
              [57n, 60n],
              [58n, 59n],
              [58n, 61n],
              [59n, 60n],
              [59n, 61n],
              [60n, 62n],
              [60n, 64n],
              [61n, 63n],
              [62n, 63n],
              [62n, 64n],
              [63n, 64n],
              [65n, 66n],
              [65n, 67n],
              [65n, 68n],
              [65n, 69n],
              [65n, 70n],
              [66n, 67n],
              [66n, 68n],
              [66n, 74n],
              [66n, 75n],
              [67n, 69n],
              [67n, 72n],
              [67n, 74n],
              [68n, 70n],
              [68n, 73n],
              [68n, 75n],
              [69n, 70n],
              [69n, 71n],
              [69n, 72n],
              [70n, 71n],
              [70n, 73n],
              [71n, 72n],
              [71n, 73n],
              [72n, 74n],
              [72n, 76n],
              [73n, 75n],
              [74n, 75n],
              [74n, 76n],
              [75n, 76n],
            ]),
          ],
          ["PetersenGraph", _petersenGraph_2(5n, 2n)],
          [
            "ShrikhandeGraph",
            _Graph_2(_listRange_2(1n, 16n), [
              [1n, 2n],
              [1n, 3n],
              [1n, 4n],
              [1n, 5n],
              [1n, 6n],
              [1n, 7n],
              [2n, 3n],
              [2n, 7n],
              [2n, 8n],
              [2n, 9n],
              [2n, 10n],
              [3n, 4n],
              [3n, 8n],
              [3n, 11n],
              [3n, 12n],
              [4n, 6n],
              [4n, 11n],
              [4n, 13n],
              [4n, 14n],
              [5n, 6n],
              [5n, 7n],
              [5n, 12n],
              [5n, 15n],
              [5n, 16n],
              [6n, 9n],
              [6n, 13n],
              [6n, 15n],
              [7n, 10n],
              [7n, 14n],
              [7n, 16n],
              [8n, 9n],
              [8n, 12n],
              [8n, 13n],
              [8n, 16n],
              [9n, 10n],
              [9n, 13n],
              [9n, 15n],
              [10n, 11n],
              [10n, 14n],
              [10n, 15n],
              [11n, 12n],
              [11n, 14n],
              [11n, 15n],
              [12n, 15n],
              [12n, 16n],
              [13n, 14n],
              [13n, 16n],
              [14n, 16n],
            ]),
          ],
          [
            "TietzeGraph",
            _Graph_2(_listRange_2(1n, 12n), [
              [1n, 2n],
              [1n, 9n],
              [1n, 10n],
              [2n, 3n],
              [2n, 6n],
              [3n, 4n],
              [3n, 8n],
              [4n, 5n],
              [4n, 11n],
              [5n, 6n],
              [5n, 9n],
              [6n, 7n],
              [7n, 8n],
              [7n, 12n],
              [8n, 9n],
              [10n, 11n],
              [10n, 12n],
              [11n, 12n],
            ]),
          ],
          [
            "TutteGraph",
            _Graph_2(_listRange_2(1n, 46n), [
              [1n, 11n],
              [1n, 12n],
              [1n, 13n],
              [2n, 3n],
              [2n, 8n],
              [2n, 20n],
              [3n, 4n],
              [3n, 42n],
              [4n, 5n],
              [4n, 28n],
              [5n, 6n],
              [5n, 34n],
              [6n, 7n],
              [6n, 46n],
              [7n, 10n],
              [7n, 30n],
              [8n, 9n],
              [8n, 22n],
              [9n, 10n],
              [9n, 23n],
              [10n, 25n],
              [11n, 14n],
              [11n, 15n],
              [12n, 27n],
              [12n, 29n],
              [13n, 31n],
              [13n, 32n],
              [14n, 16n],
              [14n, 22n],
              [15n, 16n],
              [15n, 19n],
              [16n, 17n],
              [17n, 18n],
              [17n, 21n],
              [18n, 19n],
              [18n, 24n],
              [19n, 25n],
              [20n, 26n],
              [20n, 41n],
              [21n, 22n],
              [21n, 23n],
              [23n, 24n],
              [24n, 25n],
              [26n, 27n],
              [26n, 39n],
              [27n, 35n],
              [28n, 29n],
              [28n, 40n],
              [29n, 35n],
              [30n, 31n],
              [30n, 45n],
              [31n, 36n],
              [32n, 33n],
              [32n, 36n],
              [33n, 34n],
              [33n, 43n],
              [34n, 44n],
              [35n, 37n],
              [36n, 38n],
              [37n, 39n],
              [37n, 40n],
              [38n, 43n],
              [38n, 45n],
              [39n, 41n],
              [40n, 42n],
              [41n, 42n],
              [43n, 44n],
              [44n, 46n],
              [45n, 46n],
            ]),
          ],
          [
            "TutteThreeEightCageGraph",
            _Graph_2(_listRange_2(1n, 30n), [
              [1n, 2n],
              [1n, 14n],
              [1n, 30n],
              [2n, 3n],
              [2n, 19n],
              [3n, 4n],
              [3n, 24n],
              [4n, 5n],
              [4n, 11n],
              [5n, 6n],
              [5n, 28n],
              [6n, 7n],
              [6n, 15n],
              [7n, 8n],
              [7n, 20n],
              [8n, 9n],
              [8n, 25n],
              [9n, 10n],
              [9n, 30n],
              [10n, 11n],
              [10n, 17n],
              [11n, 12n],
              [12n, 13n],
              [12n, 21n],
              [13n, 14n],
              [13n, 26n],
              [14n, 15n],
              [15n, 16n],
              [16n, 17n],
              [16n, 23n],
              [17n, 18n],
              [18n, 19n],
              [18n, 27n],
              [19n, 20n],
              [20n, 21n],
              [21n, 22n],
              [22n, 23n],
              [22n, 29n],
              [23n, 24n],
              [24n, 25n],
              [25n, 26n],
              [26n, 27n],
              [27n, 28n],
              [28n, 29n],
              [29n, 30n],
            ]),
          ],
        ]);
      }, []),
    );
  }, ["self"]),
], [
  ["sageSmallGraphCatalogue"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5yZXF1aXJlTGlicmFyeUl0ZW0oCgkJCSdTYWdlU21hbGxHcmFwaENhdGFsb2d1ZScKCQkpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _requireLibraryItem_2(_self, "SageSmallGraphCatalogue");
  }, ["self"]),
]]);
_addLibraryItem_2(
  _system,
  _recordToLibraryItem_1(
    _Record_1([
      ["name", "SageSmallGraphCatalogue"],
      ["category", "Math/Graph"],
      [
        "url",
        "https://rohandrape.net/sw/hsc3-data/data/graph/sage/small-graphs.json",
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
              return _Graph_2(
                _plusSign_2(_L_1(_at_2(_each, "vertexList")), 1n),
                _plusSign_2(_L_1(_at_2(_each, "edgeList")), 1n),
              );
            }, ["each"]),
          );
        }, ["libraryItem"]),
      ],
    ]),
  ),
);
