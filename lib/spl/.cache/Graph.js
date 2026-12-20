/*  Requires: Function Integer LibraryItem List RandomNumberGnerator Range String System  */

_declareTrait_2("@Graph", "Graph");
_declareMethodList_3(["@Graph"], "Graph", [[
  ["GeometryCollection"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHZlcnRleENvb3JkaW5hdGVzID0gc2VsZi52ZXJ0ZXhDb29yZGluYXRlczsKCQlsZXQgZ2VvbWV0cmllcyA9IFtQb2ludENsb3VkKHZlcnRleENvb3JkaW5hdGVzKV07CgkJc2VsZi5lZGdlTGlzdC5kbyB7IDplYWNoIHwKCQkJbGV0IFtpLCBqXSA9IGVhY2g7CgkJCWdlb21ldHJpZXMuYWRkISgKCQkJCUxpbmVTZWdtZW50KAoJCQkJCXZlcnRleENvb3JkaW5hdGVzW2ldLAoJCQkJCXZlcnRleENvb3JkaW5hdGVzW2pdCgkJCQkpCgkJCSkKCQl9OwoJCUdlb21ldHJ5Q29sbGVjdGlvbihnZW9tZXRyaWVzKQoJfQ==",
  function (_self) {
    let _vertexCoordinates = _vertexCoordinates_1(_self);
    let _geometries = [_PointCloud_1(_vertexCoordinates)];
    _do_2(_edgeList_1(_self), function (_each) {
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
    });
    return _GeometryCollection_1(_geometries);
  },
], [
  ["LineDrawing"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5HZW9tZXRyeUNvbGxlY3Rpb24uTGluZURyYXdpbmcKCX0=",
  function (_self) {
    return _LineDrawing_1(_GeometryCollection_1(_self));
  },
], [
  ["PerspectiveDrawing"],
  ["self", "projection"],
  "eyA6c2VsZiA6cHJvamVjdGlvbiB8CgkJc2VsZi5HZW9tZXRyeUNvbGxlY3Rpb24uUGVyc3BlY3RpdmVEcmF3aW5nKHByb2plY3Rpb24pCgl9",
  function (_self, _projection) {
    return _PerspectiveDrawing_2(_GeometryCollection_1(_self), _projection);
  },
], [
  ["PerspectiveDrawing"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5HZW9tZXRyeUNvbGxlY3Rpb24uUGVyc3BlY3RpdmVEcmF3aW5nCgl9",
  function (_self) {
    return _PerspectiveDrawing_1(_GeometryCollection_1(_self));
  },
], [
  ["adjacencyList"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi52ZXJ0ZXhMaXN0LmNvbGxlY3QgeyA6ZWFjaCB8CgkJCXNlbGYuYWRqYWNlbmN5TGlzdChlYWNoKQoJCX0KCX0=",
  function (_self) {
    return _collect_2(_vertexList_1(_self), function (_each) {
      return _adjacencyList_2(_self, _each);
    });
  },
], [
  ["adjacencyList"],
  ["self", "vertex"],
  "eyA6c2VsZiA6dmVydGV4IHwKCQlsZXQgYW5zd2VyID0gW107CgkJc2VsZi5lZGdlTGlzdC5kbyB7IDplYWNoIHwKCQkJKGVhY2hbMV0gPSB2ZXJ0ZXgpLmlmVHJ1ZSB7CgkJCQlhbnN3ZXIuYWRkIShlYWNoWzJdKQoJCQl9OwoJCQkoZWFjaFsyXSA9IHZlcnRleCkuaWZUcnVlIHsKCQkJCWFuc3dlci5hZGQhKGVhY2hbMV0pCgkJCX0KCQl9OwoJCWFuc3dlcgoJfQ==",
  function (_self, _vertex) {
    let _answer = [];
    _do_2(_edgeList_1(_self), function (_each) {
      _ifTrue_2(_equalsSign_2(_at_2(_each, 1n), _vertex), function () {
        return _addInPlace_2(_answer, _at_2(_each, 2n));
      });
      return _ifTrue_2(_equalsSign_2(_at_2(_each, 2n), _vertex), function () {
        return _addInPlace_2(_answer, _at_2(_each, 1n));
      });
    });
    return _answer;
  },
], [
  ["adjacencyMatrix"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHYgPSBzZWxmLnZlcnRleExpc3Q7CgkJeyA6aSA6aiB8CgkJCXNlbGYuZWRnZUxpc3QuY291bnQgeyA6ZWFjaCB8CgkJCQllYWNoLm1hdGNoZXNFZGdlKGkgLS0+IGopCgkJCX0KCQl9LnRhYmxlKHYsIHYpCgl9",
  function (_self) {
    let _v = _vertexList_1(_self);
    return _table_3(
      function (_i, _j) {
        return _count_2(_edgeList_1(_self), function (_each) {
          return _matchesEdge_2(
            _each,
            _hyphenMinusHyphenMinusGreaterThanSign_2(_i, _j),
          );
        });
      },
      _v,
      _v,
    );
  },
], [
  ["circularGraphPlot"],
  ["self", "options"],
  "eyA6c2VsZiA6b3B0aW9ucyB8CgkJbGV0IGsgPSBzZWxmLnZlcnRleENvdW50OwoJCWxldCBvcmRlcmluZyA9IG9wdGlvbnMuYXRJZkFic2VudCgnb3JkZXJpbmcnKSB7IFsxIC4uIGtdIH07CgkJbGV0IHJhZGl1cyA9IG9wdGlvbnMuYXRJZkFic2VudCgncmFkaXVzJykgeyAxIH07CgkJbGV0IGRyYXdDaXJjbGUgPSBvcHRpb25zLmF0SWZBYnNlbnQoJ2RyYXdDaXJjbGUnKSB7IGZhbHNlIH07CgkJbGV0IHAgPSBrLmNpcmNsZVBvaW50cyhbMCAwXSwgcmFkaXVzLCAwKTsKCQlsZXQgZSA9IHNlbGYuZWRnZUxpc3QuY29sbGVjdCB7IDplYWNoIHwKCQkJTGluZShwLmF0QWxsKG9yZGVyaW5nLmF0QWxsKGVhY2gudmVydGV4TGlzdCkpKQoJCX07CgkJWwoJCQlwLlBvaW50Q2xvdWQsCgkJCWUsCgkJCWRyYXdDaXJjbGUuaWYgeyBDaXJjbGUoWzAgMF0sIHJhZGl1cykgfSB7IFtdIH0KCQldLkxpbmVEcmF3aW5nCgl9",
  function (_self, _options) {
    let _k = _vertexCount_1(_self);
    let _ordering = _atIfAbsent_3(_options, "ordering", function () {
      return _listRange_2(1n, _k);
    });
    let _radius = _atIfAbsent_3(_options, "radius", function () {
      return 1n;
    });
    let _drawCircle = _atIfAbsent_3(_options, "drawCircle", function () {
      return false;
    });
    let _p = _circlePoints_4(_k, [0n, 0n], _radius, 0n);
    let _e = _collect_2(_edgeList_1(_self), function (_each) {
      return _Line_1(_atAll_2(_p, _atAll_2(_ordering, _vertexList_1(_each))));
    });
    return _LineDrawing_1([
      _PointCloud_1(_p),
      _e,
      _if_3(_drawCircle, function () {
        return _Circle_2([0n, 0n], _radius);
      }, function () {
        return [];
      }),
    ]);
  },
], [
  ["circularGraphPlot"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jaXJjdWxhckdyYXBoUGxvdCgKCQkJUmVjb3JkKCkKCQkpCgl9",
  function (_self) {
    return _circularGraphPlot_2(_self, _Record_0());
  },
], [
  ["complement"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5ncmFwaENvbXBsZW1lbnQKCX0=",
  function (_self) {
    return _graphComplement_1(_self);
  },
], [
  ["connectionMatrix"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHYgPSBzZWxmLnZlcnRleExpc3Q7CgkJeyA6aSA6aiB8CgkJCXNlbGYuaW5jbHVkZXNFZGdlKGkgLS0+IGopLmJvb2xlCgkJfS50YWJsZSh2LCB2KQoJfQ==",
  function (_self) {
    let _v = _vertexList_1(_self);
    return _table_3(
      function (_i, _j) {
        return _boole_1(
          _includesEdge_2(
            _self,
            _hyphenMinusHyphenMinusGreaterThanSign_2(_i, _j),
          ),
        );
      },
      _v,
      _v,
    );
  },
], [
  ["degreeSequence"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi52ZXJ0ZXhEZWdyZWUuc29ydEJ5IShpc0dyZWF0ZXIvMikKCX0=",
  function (_self) {
    return _sortByInPlace_2(_vertexDegree_1(_self), _isGreater_2);
  },
], [
  ["dijkstrasAlgorithm"],
  ["g", "s", "t"],
  "eyA6ZyA6cyA6dCB8CgkJbGV0IGsgPSBnLnZlcnRleENvdW50OwoJCWxldCB3ID0gZy5lZGdlV2VpZ2h0czsKCQlsZXQgZSA9IGcuZWRnZUxpc3Q7CgkJbGV0IHEgPSBQcmlvcml0eVF1ZXVlKCk7CgkJbGV0IGQgPSBMaXN0KGssIEluZmluaXR5KTsKCQlsZXQgcCA9IExpc3QoaywgbmlsKTsKCQlkW3NdIDo9IDA7CgkJcFtzXSA6PSBuaWw7CgkJcS5wdXNoV2l0aFByaW9yaXR5IShzLCAwKTsKCQl7CgkJCXEuaXNFbXB0eQoJCX0ud2hpbGVGYWxzZSB7CgkJCWxldCB1ID0gcS5wb3AhOwoJCQkodSA9IHQpLmlmIHsKCQkJCXEucmVtb3ZlQWxsIQoJCQl9IHsKCQkJCWcudmVydGV4T3V0TmVpZ2hib3Vycyh1KS5kbyB7IDp2IHwKCQkJCQlsZXQgdXYgPSB1IC0tPiB2OwoJCQkJCWxldCBpID0gZS5kZXRlY3RJbmRleCB7IDplYWNoIHwKCQkJCQkJZWFjaC5tYXRjaGVzRWRnZSh1dikKCQkJCQl9OwoJCQkJCWxldCBhID0gZFt1XSArIHdbaV07CgkJCQkJKGEgPCBkW3ZdKS5pZlRydWUgewoJCQkJCQlwW3ZdIDo9IHU7CgkJCQkJCWRbdl0gOj0gYTsKCQkJCQkJcS5wdXNoV2l0aFByaW9yaXR5ISh2LCBhKQoJCQkJCX0KCQkJCX0KCQkJfQoJCX07CgkJW2QsIHBdCgl9",
  function (_g, _s, _t) {
    let _k = _vertexCount_1(_g);
    let _w = _edgeWeights_1(_g);
    let _e = _edgeList_1(_g);
    let _q = _PriorityQueue_0();
    let _d = _List_2(_k, Infinity);
    let _p = _List_2(_k, null);
    _putInPlace_3(_d, _s, 0n);
    _putInPlace_3(_p, _s, null);
    _pushWithPriorityInPlace_3(_q, _s, 0n);
    _whileFalse_2(function () {
      return _isEmpty_1(_q);
    }, function () {
      let _u = _popInPlace_1(_q);
      return _if_3(_equalsSign_2(_u, _t), function () {
        return _removeAllInPlace_1(_q);
      }, function () {
        return _do_2(_vertexOutNeighbours_2(_g, _u), function (_v) {
          let _uv = _hyphenMinusHyphenMinusGreaterThanSign_2(_u, _v);
          let _i = _detectIndex_2(_e, function (_each) {
            return _matchesEdge_2(_each, _uv);
          });
          let _a = _plusSign_2(_at_2(_d, _u), _at_2(_w, _i));
          return _ifTrue_2(_lessThanSign_2(_a, _at_2(_d, _v)), function () {
            _putInPlace_3(_p, _v, _u);
            _putInPlace_3(_d, _v, _a);
            return _pushWithPriorityInPlace_3(_q, _v, _a);
          });
        });
      });
    });
    return [_d, _p];
  },
], [
  ["dijkstrasAlgorithm"],
  ["g", "s"],
  "eyA6ZyA6cyB8CgkJZy5kaWprc3RyYXNBbGdvcml0aG0ocywgbmlsKQoJfQ==",
  function (_g, _s) {
    return _dijkstrasAlgorithm_3(_g, _s, null);
  },
], [
  ["dotGraphLanguage"],
  ["self", "options"],
  "eyA6c2VsZiA6b3B0aW9ucyB8CgkJbGV0IGlzTWl4ZWQgPSBzZWxmLmlzTWl4ZWQ7CgkJbGV0IGdyYXBoVHlwZSA9IHNlbGYuaXNVbmRpcmVjdGVkLmlmIHsgJ2dyYXBoJyB9IHsgJ2RpZ3JhcGgnIH07CgkJbGV0IGJlZ2luID0gWwoJCQknJSB7Jy5mb3JtYXQoW2dyYXBoVHlwZV0pLAoJCQknZ3JhcGggW2xheW91dD0iJSJdOycuZm9ybWF0KFtvcHRpb25zWydtZXRob2QnXV0pCgkJXTsKCQlsZXQgdmVydGV4TGFiZWxzID0gc2VsZi5oYXNWZXJ0ZXhMYWJlbHMuaWYgewoJCQlzZWxmLnZlcnRleExhYmVscwoJCX0gewoJCQluaWwKCQl9OwoJCWxldCBhdHRyaWJ1dGVUZXh0ID0gWwoJCQknZ3JhcGggW3NpemU9IjEuMjE0LDAuNzUiLGJnY29sb3I9InRyYW5zcGFyZW50Il07JywKCQkJJ25vZGUgW3NoYXBlPSIlIl07Jy5mb3JtYXQoCgkJCQlbc2VsZi5oYXNWZXJ0ZXhMYWJlbHMuaWYgeyAnYm94JyB9IHsgJ3BvaW50JyB9XQoJCQkpLAoJCQknZWRnZSBbcGVud2lkdGg9IjAuNzUiLGFycm93c2l6ZT0iMC41Il07JwoJCV07CgkJbGV0IG5vZGVUZXh0ID0gc2VsZi5oYXNWZXJ0ZXhMYWJlbHMuaWYgewoJCQlzZWxmLnZlcnRleExpc3QuY29sbGVjdCB7IDplYWNoIHwKCQkJCWxldCBsYWJlbCA9IHZlcnRleExhYmVsc1tlYWNoXTsKCQkJCWxhYmVsLmlmTmlsIHsKCQkJCQknJSBbc2hhcGU9InBvaW50Il07Jy5mb3JtYXQoW2VhY2hdKQoJCQkJfSB7CgkJCQkJJyUgW2xhYmVsPSIlIixzaGFwZT0iYm94Iix3aWR0aD0iMCIsaGVpZ2h0PSIwIl07Jy5mb3JtYXQoCgkJCQkJCVtlYWNoLCBsYWJlbC5pZk5pbCB7ICcnIH0geyBsYWJlbCB9XQoJCQkJCSkKCQkJCX0KCQkJfQoJCX0gewoJCQlbJy8qIGltcGxpY2l0IG5vZGVzICovJ10KCQl9OwoJCWxldCBlZGdlVGV4dCA9IHNlbGYuZWRnZUxpc3QuY29sbGVjdCB7IDplYWNoIHwKCQkJZWFjaC5mb3JEb3QoaXNNaXhlZCkKCQl9OwoJCWxldCBlbmQgPSBbJ30nXTsKCQlbCgkJCWJlZ2luLAoJCQlhdHRyaWJ1dGVUZXh0LAoJCQlub2RlVGV4dCwKCQkJZWRnZVRleHQsCgkJCWVuZAoJCV0uY2F0ZW5hdGUudW5saW5lcwoJfQ==",
  function (_self, _options) {
    let _isMixed = _isMixed_1(_self);
    let _graphType = _if_3(_isUndirected_1(_self), function () {
      return "graph";
    }, function () {
      return "digraph";
    });
    let _begin = [
      _format_2("% {", [_graphType]),
      _format_2('graph [layout="%"];', [_at_2(_options, "method")]),
    ];
    let _vertexLabels = _if_3(_hasVertexLabels_1(_self), function () {
      return _vertexLabels_1(_self);
    }, function () {
      return null;
    });
    let _attributeText = [
      'graph [size="1.214,0.75",bgcolor="transparent"];',
      _format_2('node [shape="%"];', [
        _if_3(_hasVertexLabels_1(_self), function () {
          return "box";
        }, function () {
          return "point";
        }),
      ]),
      'edge [penwidth="0.75",arrowsize="0.5"];',
    ];
    let _nodeText = _if_3(_hasVertexLabels_1(_self), function () {
      return _collect_2(_vertexList_1(_self), function (_each) {
        let _label = _at_2(_vertexLabels, _each);
        return _ifNil_3(_label, function () {
          return _format_2('% [shape="point"];', [_each]);
        }, function () {
          return _format_2('% [label="%",shape="box",width="0",height="0"];', [
            _each,
            _ifNil_3(_label, function () {
              return "";
            }, function () {
              return _label;
            }),
          ]);
        });
      });
    }, function () {
      return ["/* implicit nodes */"];
    });
    let _edgeText = _collect_2(_edgeList_1(_self), function (_each) {
      return _forDot_2(_each, _isMixed);
    });
    let _end = ["}"];
    return _unlines_1(
      _catenate_1([_begin, _attributeText, _nodeText, _edgeText, _end]),
    );
  },
], [
  ["dotGraphLanguage"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5kb3RHcmFwaExhbmd1YWdlKAoJCQkoCgkJCQltZXRob2Q6IHNlbGYuaXNVbmRpcmVjdGVkLmlmIHsgJ25lYXRvJyB9IHsgJ2RvdCcgfQoJCQkpCgkJKQoJfQ==",
  function (_self) {
    return _dotGraphLanguage_2(
      _self,
      _Record_1([[
        "method",
        _if_3(_isUndirected_1(_self), function () {
          return "neato";
        }, function () {
          return "dot";
        }),
      ]]),
    );
  },
], [
  ["drawing"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5MaW5lRHJhd2luZy5kcmF3aW5nCgl9",
  function (_self) {
    return _drawing_1(_LineDrawing_1(_self));
  },
], [
  ["edgeCount"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5lZGdlTGlzdC5zaXplCgl9",
  function (_self) {
    return _size_1(_edgeList_1(_self));
  },
], [
  ["edgeIndex"],
  ["self", "edge"],
  "eyA6c2VsZiA6ZWRnZSB8CgkJc2VsZi5lZGdlTGlzdC5kZXRlY3RJbmRleCB7IDplYWNoIHwKCQkJZWFjaC5tYXRjaGVzRWRnZShlZGdlKQoJCX0KCX0=",
  function (_self, _edge) {
    return _detectIndex_2(_edgeList_1(_self), function (_each) {
      return _matchesEdge_2(_each, _edge);
    });
  },
], [
  ["findShortestPath"],
  ["g", "s", "t"],
  "eyA6ZyA6cyA6dCB8CgkJbGV0IGFuc3dlciA9IFtdOwoJCWxldCBbZCwgcF0gPSBnLmRpamtzdHJhc0FsZ29yaXRobShzLCB0KTsKCQlsZXQgdSA9IHQ7CgkJKCBwW3VdICE9IG5pbCB8IHsgdSA9IHMgfSApLmlmVHJ1ZSB7CgkJCXsgdSAhPSBuaWwgfS53aGlsZVRydWUgewoJCQkJYW5zd2VyLmFkZEZpcnN0ISh1KTsKCQkJCXUgOj0gcFt1XQoJCQl9CgkJfTsKCQlhbnN3ZXIKCX0=",
  function (_g, _s, _t) {
    let _answer = [];
    let __SplVar2 = _assertIsOfSize_2(_dijkstrasAlgorithm_3(_g, _s, _t), 2n);
    let _d = _at_2(__SplVar2, 1n);
    let _p = _at_2(__SplVar2, 2n);
    let _u = _t;
    _ifTrue_2(
      _verticalLine_2(
        _exclamationMarkEqualsSign_2(_at_2(_p, _u), null),
        function () {
          return _equalsSign_2(_u, _s);
        },
      ),
      function () {
        return _whileTrue_2(function () {
          return _exclamationMarkEqualsSign_2(_u, null);
        }, function () {
          _addFirstInPlace_2(_answer, _u);
          return _u = _at_2(_p, _u);
        });
      },
    );
    return _answer;
  },
], [
  ["findShortestTour"],
  ["g"],
  "eyA6ZyB8CgkJZy5ncmFwaERpc3RhbmNlTWF0cml4LmhlbGRLYXJwQWxnb3JpdGhtCgl9",
  function (_g) {
    return _heldKarpAlgorithm_1(_graphDistanceMatrix_1(_g));
  },
], [
  ["graphComplement"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IG0gPSBzZWxmLmFkamFjZW5jeU1hdHJpeDsKCQkoMUwgLSBtLnNpemUuaWRlbnRpdHlNYXRyaXggLSBtKS5hZGphY2VuY3lHcmFwaAoJfQ==",
  function (_self) {
    let _m = _adjacencyMatrix_1(_self);
    return _adjacencyGraph_1(
      _hyphenMinus_2(_hyphenMinus_2(1n, _identityMatrix_1(_size_1(_m))), _m),
    );
  },
], [
  ["graphDistance"],
  ["g", "s", "t"],
  "eyA6ZyA6cyA6dCB8CgkJbGV0IFtkLCBwXSA9IGcuZGlqa3N0cmFzQWxnb3JpdGhtKHMsIHQpOwoJCWRbdF0KCX0=",
  function (_g, _s, _t) {
    let __SplVar3 = _assertIsOfSize_2(_dijkstrasAlgorithm_3(_g, _s, _t), 2n);
    let _d = _at_2(__SplVar3, 1n);
    let _p = _at_2(__SplVar3, 2n);
    return _at_2(_d, _t);
  },
], [
  ["graphDistanceMatrix"],
  ["g"],
  "eyA6ZyB8CgkJbGV0IG4gPSBnLnZlcnRleENvdW50OwoJCWxldCBtID0gW107CgkJMS50b0RvKG4pIHsgOmkgfAoJCQlsZXQgW2QsIHBdID0gZy5kaWprc3RyYXNBbGdvcml0aG0oaSk7CgkJCW0uYWRkIShkKQoJCX07CgkJbQoJfQ==",
  function (_g) {
    let _n = _vertexCount_1(_g);
    let _m = [];
    _toDo_3(1n, _n, function (_i) {
      let __SplVar4 = _assertIsOfSize_2(_dijkstrasAlgorithm_2(_g, _i), 2n);
      let _d = _at_2(__SplVar4, 1n);
      let _p = _at_2(__SplVar4, 2n);
      return _addInPlace_2(_m, _d);
    });
    return _m;
  },
], [
  ["graphPlot"],
  ["self"],
  "eyA6c2VsZiB8CgkJW3NlbGZdLlBsb3QoJ2dyYXBoJywgKG1ldGhvZDogJ25lYXRvJykpCgl9",
  function (_self) {
    return _Plot_3([_self], "graph", _Record_1([["method", "neato"]]));
  },
], [
  ["graphProduct"],
  ["g1", "g2", "kind"],
  "eyA6ZzEgOmcyIDpraW5kIHwKCQlsZXQgY2FydGVzaWFuUHJlZGljYXRlID0geyA6dTEgOnUyIDp2MSA6djIgfAoJCQkoCgkJCQkodTEgPSB2MSkgJiB7CgkJCQkJZzIuaW5jbHVkZXNFZGdlKHUyIC0tLSB2MikKCQkJCX0KCQkJKSB8IHsKCQkJCSgKCQkJCQkodTIgPSB2MikgJiB7CgkJCQkJCWcxLmluY2x1ZGVzRWRnZSh1MSAtLS0gdjEpCgkJCQkJfQoJCQkJKQoJCQl9CgkJfTsKCQlsZXQgbm9ybWFsUHJlZGljYXRlID0geyA6dTEgOnUyIDp2MSA6djIgfAoJCQljYXJ0ZXNpYW5QcmVkaWNhdGUodTEsIHUyLCB2MSwgdjIpIHwgewoJCQkJZzIuaW5jbHVkZXNFZGdlKHUyIC0tLSB2MikgJiB7CgkJCQkJZzEuaW5jbHVkZXNFZGdlKHUxIC0tLSB2MSkKCQkJCX0KCQkJfQoJCX07CgkJbGV0IHYgPSBjYXJ0ZXNpYW5Qcm9kdWN0KGcxLnZlcnRleExpc3QsIGcyLnZlcnRleExpc3QpOwoJCWxldCBwcmVkaWNhdGUvNCA9IGtpbmQuY2FzZU9mKAoJCQlbCgkJCQknQ2FydGVzaWFuJyAtPiB7IGNhcnRlc2lhblByZWRpY2F0ZS80IH0sCgkJCQknTm9ybWFsJyAtPiB7IG5vcm1hbFByZWRpY2F0ZS80IH0KCQkJXQoJCSkgewoJCQlraW5kLmVycm9yKCdHcmFwaD4+Z3JhcGhQcm9kdWN0JykKCQl9OwoJCWxldCBlID0gW107CgkJbGV0IGsgPSB2LnNpemU7CgkJMS50b0RvKGsgLSAxKSB7IDppIHwKCQkJbGV0IFt1MSwgdTJdID0gdltpXTsKCQkJKGkgKyAxKS50b0RvKGspIHsgOmogfAoJCQkJbGV0IFt2MSwgdjJdID0gdltqXTsKCQkJCXByZWRpY2F0ZSh1MSwgdTIsIHYxLCB2MikuaWZUcnVlIHsKCQkJCQllLmFkZCEoaSAtLS0gaikKCQkJCX0KCQkJfQoJCX07CgkJR3JhcGgoWzEgLi4ga10sIGUpCgl9",
  function (_g1, _g2, _kind) {
    let _cartesianPredicate_4 = function (_u1, _u2, _v1, _v2) {
      return _verticalLine_2(
        _ampersand_2(_equalsSign_2(_u1, _v1), function () {
          return _includesEdge_2(
            _g2,
            _hyphenMinusHyphenMinusHyphenMinus_2(_u2, _v2),
          );
        }),
        function () {
          return (_ampersand_2(_equalsSign_2(_u2, _v2), function () {
            return _includesEdge_2(
              _g1,
              _hyphenMinusHyphenMinusHyphenMinus_2(_u1, _v1),
            );
          }));
        },
      );
    };
    sl.splArityCheck(
      _cartesianPredicate_4,
      4,
      "Initializer: _cartesianPredicate_4",
    );
    let _normalPredicate_4 = function (_u1, _u2, _v1, _v2) {
      return _verticalLine_2(
        _cartesianPredicate_4(_u1, _u2, _v1, _v2),
        function () {
          return _ampersand_2(
            _includesEdge_2(
              _g2,
              _hyphenMinusHyphenMinusHyphenMinus_2(_u2, _v2),
            ),
            function () {
              return _includesEdge_2(
                _g1,
                _hyphenMinusHyphenMinusHyphenMinus_2(_u1, _v1),
              );
            },
          );
        },
      );
    };
    sl.splArityCheck(
      _normalPredicate_4,
      4,
      "Initializer: _normalPredicate_4",
    );
    let _v = _cartesianProduct_2(_vertexList_1(_g1), _vertexList_1(_g2));
    let _predicate_4 = _caseOf_3(_kind, [
      _hyphenMinusGreaterThanSign_2("Cartesian", function () {
        return _cartesianPredicate_4;
      }),
      _hyphenMinusGreaterThanSign_2("Normal", function () {
        return _normalPredicate_4;
      }),
    ], function () {
      return _error_2(_kind, "Graph>>graphProduct");
    });
    sl.splArityCheck(
      _predicate_4,
      4,
      "Initializer: _predicate_4",
    );
    let _e = [];
    let _k = _size_1(_v);
    _toDo_3(1n, _hyphenMinus_2(_k, 1n), function (_i) {
      let __SplVar5 = _assertIsOfSize_2(_at_2(_v, _i), 2n);
      let _u1 = _at_2(__SplVar5, 1n);
      let _u2 = _at_2(__SplVar5, 2n);
      return _toDo_3(_plusSign_2(_i, 1n), _k, function (_j) {
        let __SplVar6 = _assertIsOfSize_2(_at_2(_v, _j), 2n);
        let _v1 = _at_2(__SplVar6, 1n);
        let _v2 = _at_2(__SplVar6, 2n);
        return _ifTrue_2(_predicate_4(_u1, _u2, _v1, _v2), function () {
          return _addInPlace_2(
            _e,
            _hyphenMinusHyphenMinusHyphenMinus_2(_i, _j),
          );
        });
      });
    });
    return _Graph_2(_listRange_2(1n, _k), _e);
  },
], [
  ["graphProduct"],
  ["g1", "g2"],
  "eyA6ZzEgOmcyIHwKCQlncmFwaFByb2R1Y3QoZzEsIGcyLCAnQ2FydGVzaWFuJykKCX0=",
  function (_g1, _g2) {
    return _graphProduct_3(_g1, _g2, "Cartesian");
  },
], [
  ["graphSum"],
  ["self", "aGraph"],
  "eyA6c2VsZiA6YUdyYXBoIHwKCQkoc2VsZi52ZXJ0ZXhDb3VudCA9IGFHcmFwaC52ZXJ0ZXhDb3VudCkuaWYgewoJCQlsZXQgbSA9IHNlbGYuYWRqYWNlbmN5TWF0cml4OwoJCQlsZXQgbiA9IGFHcmFwaC5hZGphY2VuY3lNYXRyaXg7CgkJCShtICsgbikuYWRqYWNlbmN5R3JhcGgKCQl9IHsKCQkJc2VsZi5lcnJvcignQEdyYXBoPj5ncmFwaFN1bTogbm9uLWVxdWFsIHZlcnRleCBjb3VudHMnKQoJCX0KCX0=",
  function (_self, _aGraph) {
    return _if_3(
      _equalsSign_2(_vertexCount_1(_self), _vertexCount_1(_aGraph)),
      function () {
        let _m = _adjacencyMatrix_1(_self);
        let _n = _adjacencyMatrix_1(_aGraph);
        return _adjacencyGraph_1(_plusSign_2(_m, _n));
      },
      function () {
        return _error_2(_self, "@Graph>>graphSum: non-equal vertex counts");
      },
    );
  },
], [
  ["hasValidEdgeList"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHYgPSBzZWxmLnZlcnRleExpc3Q7CgkJc2VsZi5lZGdlTGlzdC5hbGxTYXRpc2Z5IHsgOmVkZ2UgfAoJCQl2LmluY2x1ZGVzKGVkZ2VbMV0pICYgewoJCQkJdi5pbmNsdWRlcyhlZGdlWzJdKQoJCQl9CgkJfQoJfQ==",
  function (_self) {
    let _v = _vertexList_1(_self);
    return _allSatisfy_2(_edgeList_1(_self), function (_edge) {
      return _ampersand_2(_includes_2(_v, _at_2(_edge, 1n)), function () {
        return _includes_2(_v, _at_2(_edge, 2n));
      });
    });
  },
], [
  ["inEdgeListOf"],
  ["self", "vertex"],
  "eyA6c2VsZiA6dmVydGV4IHwKCQlzZWxmLmVkZ2VMaXN0LnNlbGVjdCB7IDplZGdlIHwKCQkJKGVkZ2VbMl0gPSB2ZXJ0ZXgpIHwgewoJCQkJZWRnZS5pc1VuZGlyZWN0ZWQgJiB7CgkJCQkJZWRnZVsxXSA9IHZlcnRleAoJCQkJfQoJCQl9CgkJfQoJfQ==",
  function (_self, _vertex) {
    return _select_2(_edgeList_1(_self), function (_edge) {
      return _verticalLine_2(
        _equalsSign_2(_at_2(_edge, 2n), _vertex),
        function () {
          return _ampersand_2(_isUndirected_1(_edge), function () {
            return _equalsSign_2(_at_2(_edge, 1n), _vertex);
          });
        },
      );
    });
  },
], [
  ["incidenceGraph"],
  ["self", "vertex"],
  "eyA6c2VsZiA6dmVydGV4IHwKCQlzZWxmLmluY2lkZW5jZUxpc3QodmVydGV4KS5HcmFwaAoJfQ==",
  function (_self, _vertex) {
    return _Graph_1(_incidenceList_2(_self, _vertex));
  },
], [
  ["incidenceList"],
  ["self", "vertex"],
  "eyA6c2VsZiA6dmVydGV4IHwKCQlzZWxmLmVkZ2VMaXN0LnNlbGVjdCB7IDplYWNoIHwKCQkJZWFjaFsxXSA9IHZlcnRleCB8IHsKCQkJCWVhY2hbMl0gPSB2ZXJ0ZXgKCQkJfQoJCX0KCX0=",
  function (_self, _vertex) {
    return _select_2(_edgeList_1(_self), function (_each) {
      return _verticalLine_2(
        _equalsSign_2(_at_2(_each, 1n), _vertex),
        function () {
          return _equalsSign_2(_at_2(_each, 2n), _vertex);
        },
      );
    });
  },
], [
  ["incidenceMatrix"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi52ZXJ0ZXhMaXN0LmNvbGxlY3QgeyA6diB8CgkJCXNlbGYuZWRnZUxpc3QuY29sbGVjdCB7IDplIHwKCQkJCWUuaXNVbmRpcmVjdGVkRWRnZS5pZiB7CgkJCQkJKGVbMV0gPSB2KS5pZiB7CgkJCQkJCShlWzJdID0gdikuaWYgewoJCQkJCQkJMgoJCQkJCQl9IHsKCQkJCQkJCTEKCQkJCQkJfQoJCQkJCX0gewoJCQkJCQkoZVsyXSA9IHYpLmlmIHsKCQkJCQkJCTEKCQkJCQkJfSB7CgkJCQkJCQkwCgkJCQkJCX0KCQkJCQl9CgkJCQl9IHsKCQkJCQllLmlzRGlyZWN0ZWRFZGdlLmlmIHsKCQkJCQkJKGVbMV0gPSB2KS5pZiB7CgkJCQkJCQkoZVsyXSA9IHYpLmlmIHsKCQkJCQkJCQktMgoJCQkJCQkJfSB7CgkJCQkJCQkJLTEKCQkJCQkJCX0KCQkJCQkJfSB7CgkJCQkJCQkoZVsyXSA9IHYpLmlmIHsKCQkJCQkJCQkxCgkJCQkJCQl9IHsKCQkJCQkJCQkwCgkJCQkJCQl9CgkJCQkJCX0KCQkJCQl9IHsKCQkJCQkJc2VsZi5lcnJvcignQEdyYXBoPj5pbmNpZGVuY2VNYXRyaXg6IGludmFsaWQgZWRnZScpCgkJCQkJfQoJCQkJfQoJCQl9CgkJfQoJfQ==",
  function (_self) {
    return _collect_2(_vertexList_1(_self), function (_v) {
      return _collect_2(_edgeList_1(_self), function (_e) {
        return _if_3(_isUndirectedEdge_1(_e), function () {
          return _if_3(_equalsSign_2(_at_2(_e, 1n), _v), function () {
            return _if_3(_equalsSign_2(_at_2(_e, 2n), _v), function () {
              return 2n;
            }, function () {
              return 1n;
            });
          }, function () {
            return _if_3(_equalsSign_2(_at_2(_e, 2n), _v), function () {
              return 1n;
            }, function () {
              return 0n;
            });
          });
        }, function () {
          return _if_3(_isDirectedEdge_1(_e), function () {
            return _if_3(_equalsSign_2(_at_2(_e, 1n), _v), function () {
              return _if_3(_equalsSign_2(_at_2(_e, 2n), _v), function () {
                return -2n;
              }, function () {
                return -1n;
              });
            }, function () {
              return _if_3(_equalsSign_2(_at_2(_e, 2n), _v), function () {
                return 1n;
              }, function () {
                return 0n;
              });
            });
          }, function () {
            return _error_2(_self, "@Graph>>incidenceMatrix: invalid edge");
          });
        });
      });
    });
  },
], [
  ["includesEdge"],
  ["self", "edge"],
  "eyA6c2VsZiA6ZWRnZSB8CgkJc2VsZi5lZGdlTGlzdC5hbnlTYXRpc2Z5IHsgOmVhY2ggfAoJCQllYWNoLm1hdGNoZXNFZGdlKGVkZ2UpCgkJfQoJfQ==",
  function (_self, _edge) {
    return _anySatisfy_2(_edgeList_1(_self), function (_each) {
      return _matchesEdge_2(_each, _edge);
    });
  },
], [
  ["includesVertex"],
  ["self", "vertex"],
  "eyA6c2VsZiA6dmVydGV4IHwKCQlzZWxmLnZlcnRleExpc3QuaW5jbHVkZXModmVydGV4KQoJfQ==",
  function (_self, _vertex) {
    return _includes_2(_vertexList_1(_self), _vertex);
  },
], [
  ["isDirected"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5lZGdlTGlzdC5hbGxTYXRpc2Z5KGlzRGlyZWN0ZWRFZGdlLzEpCgl9",
  function (_self) {
    return _allSatisfy_2(_edgeList_1(_self), _isDirectedEdge_1);
  },
], [
  ["isEmpty"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5lZGdlQ291bnQgPSAwCgl9",
  function (_self) {
    return _equalsSign_2(_edgeCount_1(_self), 0n);
  },
], [
  ["isLoopFree"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5lZGdlTGlzdC5hbGxTYXRpc2Z5IHsgOmVhY2ggfAoJCQllYWNoWzFdICE9IGVhY2hbMl0KCQl9Cgl9",
  function (_self) {
    return _allSatisfy_2(_edgeList_1(_self), function (_each) {
      return _exclamationMarkEqualsSign_2(_at_2(_each, 1n), _at_2(_each, 2n));
    });
  },
], [
  ["isMixed"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5lZGdlTGlzdC5hbnlTYXRpc2Z5KGlzRGlyZWN0ZWRFZGdlLzEpICYgewoJCQlzZWxmLmVkZ2VMaXN0LmFueVNhdGlzZnkoaXNVbmRpcmVjdGVkRWRnZS8xKQoJCX0KCX0=",
  function (_self) {
    return _ampersand_2(
      _anySatisfy_2(_edgeList_1(_self), _isDirectedEdge_1),
      function () {
        return _anySatisfy_2(_edgeList_1(_self), _isUndirectedEdge_1);
      },
    );
  },
], [
  ["isRegular"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi52ZXJ0ZXhEZWdyZWUubnViLnNpemUgPSAxCgl9",
  function (_self) {
    return _equalsSign_2(_size_1(_nub_1(_vertexDegree_1(_self))), 1n);
  },
], [
  ["isSimilar", "tilde"],
  ["self", "aGraph"],
  "eyA6c2VsZiA6YUdyYXBoIHwKCQlzZWxmLnZlcnRleExpc3Quc29ydCA9IGFHcmFwaC52ZXJ0ZXhMaXN0LnNvcnQgJiB7CgkJCXNlbGYuZWRnZUxpc3Quc29ydCA9IGFHcmFwaC5lZGdlTGlzdC5zb3J0CgkJfQoJfQ==",
  function (_self, _aGraph) {
    return _ampersand_2(
      _equalsSign_2(
        _sort_1(_vertexList_1(_self)),
        _sort_1(_vertexList_1(_aGraph)),
      ),
      function () {
        return _equalsSign_2(
          _sort_1(_edgeList_1(_self)),
          _sort_1(_edgeList_1(_aGraph)),
        );
      },
    );
  },
], [
  ["isSingleton"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc0VtcHR5ICYgewoJCQlzZWxmLnZlcnRleENvdW50ID0gMQoJCX0KCX0=",
  function (_self) {
    return _ampersand_2(_isEmpty_1(_self), function () {
      return _equalsSign_2(_vertexCount_1(_self), 1n);
    });
  },
], [
  ["isUndirected"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5lZGdlTGlzdC5hbGxTYXRpc2Z5KGlzVW5kaXJlY3RlZEVkZ2UvMSkKCX0=",
  function (_self) {
    return _allSatisfy_2(_edgeList_1(_self), _isUndirectedEdge_1);
  },
], [
  ["isValid"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5oYXNWYWxpZEVkZ2VMaXN0Cgl9",
  function (_self) {
    return _hasValidEdgeList_1(_self);
  },
], [
  ["kirchhoffMatrix"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHYgPSBzZWxmLnZlcnRleExpc3Q7CgkJeyA6aSA6aiB8CgkJCShpID0gaikuaWYgewoJCQkJc2VsZi52ZXJ0ZXhEZWdyZWUoaSkKCQkJfSB7CgkJCQlzZWxmLmluY2x1ZGVzRWRnZShpIC0tPiBqKS5pZiB7CgkJCQkJLTEKCQkJCX0gewoJCQkJCTAKCQkJCX0KCQkJfQoJCX0udGFibGUodiwgdikKCX0=",
  function (_self) {
    let _v = _vertexList_1(_self);
    return _table_3(
      function (_i, _j) {
        return _if_3(_equalsSign_2(_i, _j), function () {
          return _vertexDegree_2(_self, _i);
        }, function () {
          return _if_3(
            _includesEdge_2(
              _self,
              _hyphenMinusHyphenMinusGreaterThanSign_2(_i, _j),
            ),
            function () {
              return -1n;
            },
            function () {
              return 0n;
            },
          );
        });
      },
      _v,
      _v,
    );
  },
], [
  ["labeledEdgeList"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzF8CgkJc2VsZi5lZGdlTGlzdC53aXRoQ29sbGVjdCgKCQkJc2VsZi5lZGdlTGFiZWxzKGFGdW5jdGlvbi8xKSwKCQkJLT4KCQkpCgl9",
  function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    );

    return _withCollect_3(
      _edgeList_1(_self),
      _edgeLabels_2(_self, _aFunction_1),
      _hyphenMinusGreaterThanSign_2,
    );
  },
], [
  ["labeledVertexList"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzF8CgkJc2VsZi52ZXJ0ZXhMaXN0LndpdGhDb2xsZWN0KAoJCQlzZWxmLnZlcnRleExhYmVscyhhRnVuY3Rpb24vMSksCgkJCS0+CgkJKQoJfQ==",
  function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    );

    return _withCollect_3(
      _vertexList_1(_self),
      _vertexLabels_2(_self, _aFunction_1),
      _hyphenMinusGreaterThanSign_2,
    );
  },
], [
  ["lineGraph"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGsgPSBzZWxmLmVkZ2VDb3VudDsKCQlsZXQgdiA9IFsxIC4uIGtdOwoJCWxldCBlID0gW107CgkJc2VsZi5pc1VuZGlyZWN0ZWQuaWZUcnVlIHsKCQkJMS50b0RvKGspIHsgOmkgfAoJCQkJKGkgKyAxKS50b0RvKGspIHsgOmogfAoJCQkJCXNlbGYuZWRnZUxpc3RbaV0uaGFzQ29tbW9uVmVydGV4KAoJCQkJCQlzZWxmLmVkZ2VMaXN0W2pdCgkJCQkJKS5pZlRydWUgewoJCQkJCQllLmFkZCEoW2ksIGpdKQoJCQkJCX0KCQkJCX0KCQkJfQoJCX07CgkJc2VsZi5pc0RpcmVjdGVkLmlmVHJ1ZSB7CgkJCTEudG9EbyhrKSB7IDppIHwKCQkJCShpICsgMSkudG9EbyhrKSB7IDpqIHwKCQkJCQkoCgkJCQkJCWkgIT0gaiAmIHsKCQkJCQkJCXNlbGYuZWRnZUxpc3RbaV1bMl0gPSBzZWxmLmVkZ2VMaXN0W2pdWzFdCgkJCQkJCX0KCQkJCQkpLmlmVHJ1ZSB7CgkJCQkJCWUuYWRkIShpIC0tPiBqKQoJCQkJCX0KCQkJCX0KCQkJfQoJCX07CgkJc2VsZi5pc01peGVkLmlmVHJ1ZSB7CgkJCXNlbGYuZXJyb3IoJ0BHcmFwaD4+bGluZUdyYXBoOiBtaXhlZCBncmFwaCcpCgkJfTsKCQlHcmFwaCh2LCBlKQoJfQ==",
  function (_self) {
    let _k = _edgeCount_1(_self);
    let _v = _listRange_2(1n, _k);
    let _e = [];
    _ifTrue_2(_isUndirected_1(_self), function () {
      return _toDo_3(1n, _k, function (_i) {
        return _toDo_3(_plusSign_2(_i, 1n), _k, function (_j) {
          return _ifTrue_2(
            _hasCommonVertex_2(
              _at_2(_edgeList_1(_self), _i),
              _at_2(_edgeList_1(_self), _j),
            ),
            function () {
              return _addInPlace_2(_e, [_i, _j]);
            },
          );
        });
      });
    });
    _ifTrue_2(_isDirected_1(_self), function () {
      return _toDo_3(1n, _k, function (_i) {
        return _toDo_3(_plusSign_2(_i, 1n), _k, function (_j) {
          return _ifTrue_2(
            _ampersand_2(_exclamationMarkEqualsSign_2(_i, _j), function () {
              return _equalsSign_2(
                _at_2(_at_2(_edgeList_1(_self), _i), 2n),
                _at_2(_at_2(_edgeList_1(_self), _j), 1n),
              );
            }),
            function () {
              return _addInPlace_2(
                _e,
                _hyphenMinusHyphenMinusGreaterThanSign_2(_i, _j),
              );
            },
          );
        });
      });
    });
    _ifTrue_2(_isMixed_1(_self), function () {
      return _error_2(_self, "@Graph>>lineGraph: mixed graph");
    });
    return _Graph_2(_v, _e);
  },
], [
  ["linearGraphPlot"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGsgPSBzZWxmLnZlcnRleENvdW50OwoJCWxldCBwID0gMS50b0NvbGxlY3QoaykgeyA6aSB8IFtpIDBdIH07CgkJbGV0IGUgPSBzZWxmLmVkZ2VMaXN0LmNvbGxlY3QgeyA6ZWFjaCB8CgkJCWxldCBbaSwgal0gPSBlYWNoOwoJCQlsZXQgeSA9IChqIC0gaSkgLyAyOwoJCQlsZXQgeCA9IGkgKyB5OwoJCQlMaW5lKFtpIDA7IHggeTsgaiAwXSkKCQl9OwoJCVsKCQkJTGluZShbMSAwOyBrIDBdKSwKCQkJUG9pbnRDbG91ZChwKSwKCQkJUG9pbnQoWzEsIGsgLyAyXSksCgkJCWUKCQldLkxpbmVEcmF3aW5nCgl9",
  function (_self) {
    let _k = _vertexCount_1(_self);
    let _p = _toCollect_3(1n, _k, function (_i) {
      return [_i, 0n];
    });
    let _e = _collect_2(_edgeList_1(_self), function (_each) {
      let __SplVar7 = _assertIsOfSize_2(_each, 2n);
      let _i = _at_2(__SplVar7, 1n);
      let _j = _at_2(__SplVar7, 2n);
      let _y = _solidus_2(_hyphenMinus_2(_j, _i), 2n);
      let _x = _plusSign_2(_i, _y);
      return _Line_1([[_i, 0n], [_x, _y], [_j, 0n]]);
    });
    return _LineDrawing_1([
      _Line_1([[1n, 0n], [_k, 0n]]),
      _PointCloud_1(_p),
      _Point_1([1n, _solidus_2(_k, 2n)]),
      _e,
    ]);
  },
], [
  ["meanGraphDistance"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IG0gPSBzZWxmLmdyYXBoRGlzdGFuY2VNYXRyaXg7CgkJbS5vZmZEaWFnb25hbE1lYW4KCX0=",
  function (_self) {
    let _m = _graphDistanceMatrix_1(_self);
    return _offDiagonalMean_1(_m);
  },
], [
  ["neighbourhoodGraph"],
  ["self", "vertex"],
  "eyA6c2VsZiA6dmVydGV4IHwKCQlsZXQgdmVydGV4TGlzdCA9IFtdOwoJCXNlbGYuaW5jaWRlbmNlTGlzdCh2ZXJ0ZXgpLmRvIHsgOmVhY2ggfAoJCQl2ZXJ0ZXhMaXN0LmFkZEFsbCEoZWFjaC52ZXJ0ZXhMaXN0KQoJCX07CgkJc2VsZi5zdWJncmFwaCh2ZXJ0ZXhMaXN0KQoJfQ==",
  function (_self, _vertex) {
    let _vertexList = [];
    _do_2(_incidenceList_2(_self, _vertex), function (_each) {
      return _addAllInPlace_2(_vertexList, _vertexList_1(_each));
    });
    return _subgraph_2(_self, _vertexList);
  },
], [
  ["neighbours"],
  ["self", "vertex"],
  "eyA6c2VsZiA6dmVydGV4IHwKCQlsZXQgdmVydGV4TGlzdCA9IFtdOwoJCXNlbGYuaW5jaWRlbmNlTGlzdCh2ZXJ0ZXgpLmRvIHsgOmVhY2ggfAoJCQl2ZXJ0ZXhMaXN0LmFkZEFsbCEoZWFjaC52ZXJ0ZXhMaXN0KQoJCX07CgkJdmVydGV4TGlzdC51bmlxdWUoPT0pLndpdGhvdXQhKHZlcnRleCkKCX0=",
  function (_self, _vertex) {
    let _vertexList = [];
    _do_2(_incidenceList_2(_self, _vertex), function (_each) {
      return _addAllInPlace_2(_vertexList, _vertexList_1(_each));
    });
    return _withoutInPlace_2(
      _unique_2(_vertexList, _equalsSignEqualsSign_2),
      _vertex,
    );
  },
], [
  ["outEdgeListOf"],
  ["self", "vertex"],
  "eyA6c2VsZiA6dmVydGV4IHwKCQlzZWxmLmVkZ2VMaXN0LnNlbGVjdCB7IDplZGdlIHwKCQkJKGVkZ2VbMV0gPSB2ZXJ0ZXgpIHwgewoJCQkJZWRnZS5pc1VuZGlyZWN0ZWQgJiB7CgkJCQkJZWRnZVsyXSA9IHZlcnRleAoJCQkJfQoJCQl9CgkJfQoJfQ==",
  function (_self, _vertex) {
    return _select_2(_edgeList_1(_self), function (_edge) {
      return _verticalLine_2(
        _equalsSign_2(_at_2(_edge, 1n), _vertex),
        function () {
          return _ampersand_2(_isUndirected_1(_edge), function () {
            return _equalsSign_2(_at_2(_edge, 2n), _vertex);
          });
        },
      );
    });
  },
], [
  ["plus", "plusSign"],
  ["self", "aGraph"],
  "eyA6c2VsZiA6YUdyYXBoIHwKCQlzZWxmLmdyYXBoU3VtKGFHcmFwaCkKCX0=",
  function (_self, _aGraph) {
    return _graphSum_2(_self, _aGraph);
  },
], [
  ["seidelAdjacencyMatrix"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGEgPSBzZWxmLmdyYXBoQ29tcGxlbWVudC5hZGphY2VuY3lNYXRyaXg7CgkJbGV0IGIgPSBzZWxmLmFkamFjZW5jeU1hdHJpeDsKCQlhIC0gYgoJfQ==",
  function (_self) {
    let _a = _adjacencyMatrix_1(_graphComplement_1(_self));
    let _b = _adjacencyMatrix_1(_self);
    return _hyphenMinus_2(_a, _b);
  },
], [
  ["simpleGraph"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHYgPSBzZWxmLnZlcnRleExpc3Q7CgkJbGV0IGUgPSBVbnNvcnRlZFNldCgpOwoJCWUuY29tcGFyYXRvciA6PSBtYXRjaGVzRWRnZS8yOwoJCXNlbGYuZWRnZUxpc3QuZG8geyA6ZWFjaCB8CgkJCShlYWNoWzFdICE9IGVhY2hbMl0pLmlmVHJ1ZSB7CgkJCQllLmluY2x1ZGUhKGVhY2gpCgkJCX0KCQl9OwoJCUdyYXBoKHYsIGUuTGlzdCkKCX0=",
  function (_self) {
    let _v = _vertexList_1(_self);
    let _e = _UnsortedSet_0();
    _comparatorMutateInPlace_2(_e, _matchesEdge_2);
    _do_2(_edgeList_1(_self), function (_each) {
      return _ifTrue_2(
        _exclamationMarkEqualsSign_2(_at_2(_each, 1n), _at_2(_each, 2n)),
        function () {
          return _includeInPlace_2(_e, _each);
        },
      );
    });
    return _Graph_2(_v, _List_1(_e));
  },
], [
  ["subgraph"],
  ["self", "vertexList"],
  "eyA6c2VsZiA6dmVydGV4TGlzdCB8CgkJc2VsZi5lZGdlTGlzdC5zZWxlY3QgeyA6ZWFjaCB8CgkJCXZlcnRleExpc3QuaW5jbHVkZXNBbGwoZWFjaC52ZXJ0ZXhMaXN0KQoJCX0uR3JhcGgKCX0=",
  function (_self, _vertexList) {
    return _Graph_1(_select_2(_edgeList_1(_self), function (_each) {
      return _includesAll_2(_vertexList, _vertexList_1(_each));
    }));
  },
], [
  ["treePlot"],
  ["self"],
  "eyA6c2VsZiB8CgkJUGxvdChbc2VsZl0sICdncmFwaCcsIChtZXRob2Q6ICdkb3QnKSkKCX0=",
  function (_self) {
    return _Plot_3([_self], "graph", _Record_1([["method", "dot"]]));
  },
], [
  ["undirectedGraph"],
  ["self"],
  "eyA6c2VsZiB8CgkJR3JhcGgoCgkJCXNlbGYKCQkJLnZlcnRleExpc3QsCgkJCXNlbGYKCQkJLmVkZ2VMaXN0CgkJCS5jb2xsZWN0KFVuZGlyZWN0ZWRFZGdlLzEpCgkJCS5kZWxldGVEdXBsaWNhdGVzKG1hdGNoZXNFZGdlLzIpCgkJKQoJfQ==",
  function (_self) {
    return _Graph_2(
      _vertexList_1(_self),
      _deleteDuplicates_2(
        _collect_2(_edgeList_1(_self), _UndirectedEdge_1),
        _matchesEdge_2,
      ),
    );
  },
], [
  ["vertexCount"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi52ZXJ0ZXhMaXN0LnNpemUKCX0=",
  function (_self) {
    return _size_1(_vertexList_1(_self));
  },
], [
  ["vertexDegree"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi52ZXJ0ZXhMaXN0LmNvbGxlY3QgeyA6dmVydGV4IHwKCQkJc2VsZi52ZXJ0ZXhEZWdyZWUodmVydGV4KQoJCX0KCX0=",
  function (_self) {
    return _collect_2(_vertexList_1(_self), function (_vertex) {
      return _vertexDegree_2(_self, _vertex);
    });
  },
], [
  ["vertexDegree"],
  ["self", "vertex"],
  "eyA6c2VsZiA6dmVydGV4IHwKCQlsZXQgYW5zd2VyID0gMDsKCQlzZWxmLmVkZ2VMaXN0LmRvIHsgOmVhY2ggfAoJCQkodmVydGV4ID0gZWFjaFsxXSkuaWZUcnVlIHsKCQkJCWFuc3dlciA6PSBhbnN3ZXIgKyAxCgkJCX07CgkJCSh2ZXJ0ZXggPSBlYWNoWzJdKS5pZlRydWUgewoJCQkJYW5zd2VyIDo9IGFuc3dlciArIDEKCQkJfQoJCX07CgkJYW5zd2VyCgl9",
  function (_self, _vertex) {
    let _answer = 0n;
    _do_2(_edgeList_1(_self), function (_each) {
      _ifTrue_2(_equalsSign_2(_vertex, _at_2(_each, 1n)), function () {
        return _answer = _plusSign_2(_answer, 1n);
      });
      return _ifTrue_2(_equalsSign_2(_vertex, _at_2(_each, 2n)), function () {
        return _answer = _plusSign_2(_answer, 1n);
      });
    });
    return _answer;
  },
], [
  ["vertexInDegree"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi52ZXJ0ZXhMaXN0LmNvbGxlY3QgeyA6dmVydGV4IHwKCQkJc2VsZi52ZXJ0ZXhJbkRlZ3JlZSh2ZXJ0ZXgpCgkJfQoJfQ==",
  function (_self) {
    return _collect_2(_vertexList_1(_self), function (_vertex) {
      return _vertexInDegree_2(_self, _vertex);
    });
  },
], [
  ["vertexInDegree"],
  ["self", "vertex"],
  "eyA6c2VsZiA6dmVydGV4IHwKCQlsZXQgYW5zd2VyID0gMDsKCQlzZWxmLnZlcnRleEluTmVpZ2hib3Vyc0RvKHZlcnRleCkgeyA6dW51c2VkIHwKCQkJYW5zd2VyIDo9IGFuc3dlciArIDEKCQl9OwoJCWFuc3dlcgoJfQ==",
  function (_self, _vertex) {
    let _answer = 0n;
    _vertexInNeighboursDo_3(_self, _vertex, function (_unused) {
      return _answer = _plusSign_2(_answer, 1n);
    });
    return _answer;
  },
], [
  ["vertexInNeighbours"],
  ["self", "vertex"],
  "eyA6c2VsZiA6dmVydGV4IHwKCQlsZXQgYW5zd2VyID0gW107CgkJc2VsZi52ZXJ0ZXhJbk5laWdoYm91cnNEbyh2ZXJ0ZXgpIHsgOmVhY2ggfAoJCQlhbnN3ZXIuYWRkIShlYWNoKQoJCX07CgkJYW5zd2VyCgl9",
  function (_self, _vertex) {
    let _answer = [];
    _vertexInNeighboursDo_3(_self, _vertex, function (_each) {
      return _addInPlace_2(_answer, _each);
    });
    return _answer;
  },
], [
  ["vertexInNeighboursDo"],
  ["self", "vertex", "aFunction/1"],
  "eyA6c2VsZiA6dmVydGV4IDphRnVuY3Rpb24vMSB8CgkJc2VsZi5lZGdlTGlzdC5kbyB7IDplYWNoIHwKCQkJKHZlcnRleCA9IGVhY2hbMl0pLmlmVHJ1ZSB7CgkJCQlhRnVuY3Rpb24oZWFjaFsxXSkKCQkJfTsKCQkJZWFjaC5pc1VuZGlyZWN0ZWRFZGdlLmlmVHJ1ZSB7CgkJCQkodmVydGV4ID0gZWFjaFsxXSkuaWZUcnVlIHsKCQkJCQlhRnVuY3Rpb24oZWFjaFsyXSkKCQkJCX0KCQkJfQoJCX0KCX0=",
  function (_self, _vertex, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _vertex, _aFunction_1",
    );

    return _do_2(_edgeList_1(_self), function (_each) {
      _ifTrue_2(_equalsSign_2(_vertex, _at_2(_each, 2n)), function () {
        return _aFunction_1(_at_2(_each, 1n));
      });
      return _ifTrue_2(_isUndirectedEdge_1(_each), function () {
        return _ifTrue_2(_equalsSign_2(_vertex, _at_2(_each, 1n)), function () {
          return _aFunction_1(_at_2(_each, 2n));
        });
      });
    });
  },
], [
  ["vertexOutDegree"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi52ZXJ0ZXhMaXN0LmNvbGxlY3QgeyA6dmVydGV4IHwKCQkJc2VsZi52ZXJ0ZXhPdXREZWdyZWUodmVydGV4KQoJCX0KCX0=",
  function (_self) {
    return _collect_2(_vertexList_1(_self), function (_vertex) {
      return _vertexOutDegree_2(_self, _vertex);
    });
  },
], [
  ["vertexOutDegree"],
  ["self", "vertex"],
  "eyA6c2VsZiA6dmVydGV4IHwKCQlsZXQgYW5zd2VyID0gMDsKCQlzZWxmLnZlcnRleE91dERvKHZlcnRleCkgeyA6dW51c2VkIHwKCQkJYW5zd2VyIDo9IGFuc3dlciArIDEKCQl9OwoJCWFuc3dlcgoJfQ==",
  function (_self, _vertex) {
    let _answer = 0n;
    _vertexOutDo_3(_self, _vertex, function (_unused) {
      return _answer = _plusSign_2(_answer, 1n);
    });
    return _answer;
  },
], [
  ["vertexOutDo"],
  ["self", "vertex", "aFunction/1"],
  "eyA6c2VsZiA6dmVydGV4IDphRnVuY3Rpb24vMSB8CgkJc2VsZi5lZGdlTGlzdC5kbyB7IDplYWNoIHwKCQkJKHZlcnRleCA9IGVhY2hbMV0pLmlmVHJ1ZSB7CgkJCQlhRnVuY3Rpb24oZWFjaFsyXSkKCQkJfTsKCQkJZWFjaC5pc1VuZGlyZWN0ZWRFZGdlLmlmVHJ1ZSB7CgkJCQkodmVydGV4ID0gZWFjaFsyXSkuaWZUcnVlIHsKCQkJCQlhRnVuY3Rpb24oZWFjaFsxXSkKCQkJCX0KCQkJfQoJCX0KCX0=",
  function (_self, _vertex, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _vertex, _aFunction_1",
    );

    return _do_2(_edgeList_1(_self), function (_each) {
      _ifTrue_2(_equalsSign_2(_vertex, _at_2(_each, 1n)), function () {
        return _aFunction_1(_at_2(_each, 2n));
      });
      return _ifTrue_2(_isUndirectedEdge_1(_each), function () {
        return _ifTrue_2(_equalsSign_2(_vertex, _at_2(_each, 2n)), function () {
          return _aFunction_1(_at_2(_each, 1n));
        });
      });
    });
  },
], [
  ["vertexOutNeighbours"],
  ["self", "vertex"],
  "eyA6c2VsZiA6dmVydGV4IHwKCQlsZXQgYW5zd2VyID0gW107CgkJc2VsZi52ZXJ0ZXhPdXREbyh2ZXJ0ZXgpIHsgOmVhY2ggfAoJCQlhbnN3ZXIuYWRkIShlYWNoKQoJCX07CgkJYW5zd2VyCgl9",
  function (_self, _vertex) {
    let _answer = [];
    _vertexOutDo_3(_self, _vertex, function (_each) {
      return _addInPlace_2(_answer, _each);
    });
    return _answer;
  },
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
  function (_self, _edge) {
    return _addInPlace_2(_edgeList_1(_self), _edge);
  },
], [
  ["dotDrawing"],
  ["self", "options"],
  "eyA6c2VsZiA6b3B0aW9ucyB8CgkJbGV0IGxheW91dEVuZ2luZSA9IG9wdGlvbnNbJ21ldGhvZCddOwoJCXNlbGYKCQkuZG90R3JhcGhMYW5ndWFnZSgKCQkJb3B0aW9ucwoJCSkuZG90TGF5b3V0KAoJCQknc3ZnJywKCQkJbGF5b3V0RW5naW5lCgkJKS50aGVuIHsgOmFuc3dlciB8CgkJCWFuc3dlci5TdmcKCQl9Cgl9",
  function (_self, _options) {
    let _layoutEngine = _at_2(_options, "method");
    return _then_2(
      _dotLayout_3(_dotGraphLanguage_2(_self, _options), "svg", _layoutEngine),
      function (_answer) {
        return _Svg_1(_answer);
      },
    );
  },
], [
  ["edgeLabels"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5wcm9wZXJ0aWVzWydlZGdlTGFiZWxzJ10KCX0=",
  function (_self) {
    return _at_2(_properties_1(_self), "edgeLabels");
  },
], [
  ["edgeLabels"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCXNlbGYucHJvcGVydGllcy5hdElmQWJzZW50KCdlZGdlTGFiZWxzJykgewoJCQlzZWxmLmVkZ2VMaXN0LmNvbGxlY3QoYUZ1bmN0aW9uLzEpCgkJfQoJfQ==",
  function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    );

    return _atIfAbsent_3(_properties_1(_self), "edgeLabels", function () {
      return _collect_2(_edgeList_1(_self), _aFunction_1);
    });
  },
], [
  ["edgeLabelsMutateInPlace"],
  ["self", "aList"],
  "eyA6c2VsZiA6YUxpc3QgfAoJCXNlbGYucHJvcGVydGllc1snZWRnZUxhYmVscyddIDo9IGFMaXN0OwoJCXNlbGYKCX0=",
  function (_self, _aList) {
    _putInPlace_3(_properties_1(_self), "edgeLabels", _aList);
    return _self;
  },
], [
  ["edgeWeights"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5wcm9wZXJ0aWVzLmF0SWZBYnNlbnQoJ2VkZ2VXZWlnaHRzJykgewoJCQlMaXN0KHNlbGYuZWRnZUNvdW50LCAxKQoJCX0KCX0=",
  function (_self) {
    return _atIfAbsent_3(_properties_1(_self), "edgeWeights", function () {
      return _List_2(_edgeCount_1(_self), 1n);
    });
  },
], [
  ["edgeWeightsInPlace"],
  ["self", "aList"],
  "eyA6c2VsZiA6YUxpc3QgfAoJCXNlbGYucHJvcGVydGllc1snZWRnZVdlaWdodHMnXSA6PSBhTGlzdDsKCQlzZWxmCgl9",
  function (_self, _aList) {
    _putInPlace_3(_properties_1(_self), "edgeWeights", _aList);
    return _self;
  },
], [
  ["hasEdgeLabels"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5wcm9wZXJ0aWVzLmluY2x1ZGVzS2V5KCdlZGdlTGFiZWxzJykKCX0=",
  function (_self) {
    return _includesKey_2(_properties_1(_self), "edgeLabels");
  },
], [
  ["hasVertexLabels"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5wcm9wZXJ0aWVzLmluY2x1ZGVzS2V5KCd2ZXJ0ZXhMYWJlbHMnKQoJfQ==",
  function (_self) {
    return _includesKey_2(_properties_1(_self), "vertexLabels");
  },
], [
  ["includeEdge"],
  ["self", "edge"],
  "eyA6c2VsZiA6ZWRnZSB8CgkJc2VsZi5pbmNsdWRlc0VkZ2UoZWRnZSkuaWZGYWxzZSB7CgkJCXNlbGYuYWRkRWRnZShlZGdlKQoJCX0KCX0=",
  function (_self, _edge) {
    return _ifFalse_2(_includesEdge_2(_self, _edge), function () {
      return _addEdge_2(_self, _edge);
    });
  },
], [
  ["isEdgeWeightedGraph"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5wcm9wZXJ0aWVzLmluY2x1ZGVzS2V5KCdlZGdlV2VpZ2h0cycpCgl9",
  function (_self) {
    return _includesKey_2(_properties_1(_self), "edgeWeights");
  },
], [
  ["printString"],
  ["self"],
  "eyA6c2VsZiB8CgkJJ0dyYXBoKCUpJy5mb3JtYXQoW3NlbGYuZWRnZUxpc3RdKQoJfQ==",
  function (_self) {
    return _format_2("Graph(%)", [_edgeList_1(_self)]);
  },
], [
  ["vertexCoordinates"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5wcm9wZXJ0aWVzWyd2ZXJ0ZXhDb29yZGluYXRlcyddCgl9",
  function (_self) {
    return _at_2(_properties_1(_self), "vertexCoordinates");
  },
], [
  ["vertexCoordinatesMutateInPlace"],
  ["self", "aList"],
  "eyA6c2VsZiA6YUxpc3QgfAoJCXNlbGYucHJvcGVydGllc1sndmVydGV4Q29vcmRpbmF0ZXMnXSA6PSBhTGlzdDsKCQlzZWxmCgl9",
  function (_self, _aList) {
    _putInPlace_3(_properties_1(_self), "vertexCoordinates", _aList);
    return _self;
  },
], [
  ["vertexLabels"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCXNlbGYucHJvcGVydGllcy5hdElmQWJzZW50KCd2ZXJ0ZXhMYWJlbHMnKSB7CgkJCXNlbGYudmVydGV4TGlzdC5jb2xsZWN0KGFGdW5jdGlvbi8xKQoJCX0KCX0=",
  function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    );

    return _atIfAbsent_3(_properties_1(_self), "vertexLabels", function () {
      return _collect_2(_vertexList_1(_self), _aFunction_1);
    });
  },
], [
  ["vertexLabels"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5wcm9wZXJ0aWVzWyd2ZXJ0ZXhMYWJlbHMnXQoJfQ==",
  function (_self) {
    return _at_2(_properties_1(_self), "vertexLabels");
  },
], [
  ["vertexLabelsMutateInPlace"],
  ["self", "aList"],
  "eyA6c2VsZiA6YUxpc3QgfAoJCXNlbGYucHJvcGVydGllc1sndmVydGV4TGFiZWxzJ10gOj0gYUxpc3Q7CgkJc2VsZgoJfQ==",
  function (_self, _aList) {
    _putInPlace_3(_properties_1(_self), "vertexLabels", _aList);
    return _self;
  },
]]);
_declareMethodList_3(["List", "Range"], "Graph", [[
  ["Graph"],
  ["vertexList", "edgeList"],
  "eyA6dmVydGV4TGlzdCA6ZWRnZUxpc3QgfAoJCW5ld0dyYXBoKCkuaW5pdGlhbGl6ZVNsb3RzKAoJCQl2ZXJ0ZXhMaXN0LAoJCQllZGdlTGlzdC5lZGdlTGlzdCwKCQkJUmVjb3JkKCkKCQkpCgl9",
  function (_vertexList, _edgeList) {
    return _initializeSlots_4(
      _newGraph_0(),
      _vertexList,
      _edgeList_1(_edgeList),
      _Record_0(),
    );
  },
]]);
_declareMethodList_3(["Integer"], "Graph", [[
  ["balancedCayleyTree"],
  ["n", "k"],
  "eyA6biA6ayB8CgkJbGV0IGdhcExpc3QgPSBbMUxdICsrIDBMLnRvQ29sbGVjdChrIC0gMUwpIHsgOmkgfAoJCQluICogKChuIC0gMUwpIF4gaSkKCQl9OwoJCWxldCBzdGFydExpc3QgPSAoWzBMXSArKyBnYXBMaXN0KS5wcmVmaXhTdW0gKyAxTDsKCQlsZXQgdiA9IFsxTCAuLiBnYXBMaXN0LnN1bV07CgkJbGV0IGUgPSBbXTsKCQkxTC50b0RvKGspIHsgOmkgfAoJCQlsZXQgY291bnQgPSAoaSA9IDFMKS5pZiB7IG4gfSB7IG4gLSAxTCB9OwoJCQlsZXQgc3RhcnQgPSBzdGFydExpc3RbaV07CgkJCWxldCBnYXAgPSBnYXBMaXN0W2ldOwoJCQlsZXQgYmVnaW4gPSBzdGFydDsKCQkJbGV0IGVuZCA9IHN0YXJ0ICsgZ2FwOwoJCQlnYXAudGltZXNSZXBlYXQgewoJCQkJY291bnQudGltZXNSZXBlYXQgewoJCQkJCWUuYWRkIShiZWdpbiAtLS0gZW5kKTsKCQkJCQllbmQgOj0gZW5kICsgMUwKCQkJCX07CgkJCQliZWdpbiA6PSBiZWdpbiArIDFMCgkJCX0KCQl9OwoJCUdyYXBoKHYsIGUpCgl9",
  function (_n, _k) {
    let _gapList = _plusSignPlusSign_2(
      [1n],
      _toCollect_3(0n, _hyphenMinus_2(_k, 1n), function (_i) {
        return _asterisk_2(_n, _circumflexAccent_2(_hyphenMinus_2(_n, 1n), _i));
      }),
    );
    let _startList = _plusSign_2(
      _prefixSum_1(_plusSignPlusSign_2([0n], _gapList)),
      1n,
    );
    let _v = _listRange_2(1n, _sum_1(_gapList));
    let _e = [];
    _toDo_3(1n, _k, function (_i) {
      let _count = _if_3(_equalsSign_2(_i, 1n), function () {
        return _n;
      }, function () {
        return _hyphenMinus_2(_n, 1n);
      });
      let _start = _at_2(_startList, _i);
      let _gap = _at_2(_gapList, _i);
      let _begin = _start;
      let _end = _plusSign_2(_start, _gap);
      return _timesRepeat_2(_gap, function () {
        _timesRepeat_2(_count, function () {
          _addInPlace_2(_e, _hyphenMinusHyphenMinusHyphenMinus_2(_begin, _end));
          return _end = _plusSign_2(_end, 1n);
        });
        return _begin = _plusSign_2(_begin, 1n);
      });
    });
    return _Graph_2(_v, _e);
  },
], [
  ["bookGraph"],
  ["self"],
  "eyA6c2VsZiB8CgkJKHNlbGYgKyAxTCkuc3RhckdyYXBoCgkJLmdyYXBoUHJvZHVjdCgKCQkJMkwucGF0aEdyYXBoCgkJKQoJfQ==",
  function (_self) {
    return _graphProduct_2(
      _starGraph_1(_plusSign_2(_self, 1n)),
      _pathGraph_1(2n),
    );
  },
], [
  ["cayleyTree"],
  ["n", "k"],
  "eyA6biA6ayB8CgkJbGV0IHYgPSBbMUwgLi4gbiArIDFMXTsKCQlsZXQgZSA9IDJMLnRvQ29sbGVjdChuICsgMUwpIHsgOmkgfAoJCQkxTCAtLS0gaQoJCX07CgkJewoJCQlrID4gMUwKCQl9LndoaWxlVHJ1ZSB7CgkJCWxldCBpID0gdi5sYXN0OwoJCQkxTC50b0RvKG4gLSAxTCkgeyA6aiB8CgkJCQl2LmFkZCEoaSArIGopOwoJCQkJZS5hZGQhKGkgLS0tIChpICsgaikpCgkJCX07CgkJCWsgOj0gayAtIDFMCgkJfTsKCQlHcmFwaCh2LCBlKQoJfQ==",
  function (_n, _k) {
    let _v = _listRange_2(1n, _plusSign_2(_n, 1n));
    let _e = _toCollect_3(2n, _plusSign_2(_n, 1n), function (_i) {
      return _hyphenMinusHyphenMinusHyphenMinus_2(1n, _i);
    });
    _whileTrue_2(function () {
      return _greaterThanSign_2(_k, 1n);
    }, function () {
      let _i = _last_1(_v);
      _toDo_3(1n, _hyphenMinus_2(_n, 1n), function (_j) {
        _addInPlace_2(_v, _plusSign_2(_i, _j));
        return _addInPlace_2(
          _e,
          _hyphenMinusHyphenMinusHyphenMinus_2(_i, _plusSign_2(_i, _j)),
        );
      });
      return _k = _hyphenMinus_2(_k, 1n);
    });
    return _Graph_2(_v, _e);
  },
], [
  ["circulantGraph"],
  ["self", "aList"],
  "eyA6c2VsZiA6YUxpc3QgfAoJCWxldCBlID0gW107CgkJMUwudG9EbyhzZWxmKSB7IDppIHwKCQkJYUxpc3QuZG8geyA6aiB8CgkJCQllLmFkZCEoW2ksIChpIC0gaikubW9kKHNlbGYsIDFMKV0pOwoJCQkJZS5hZGQhKFtpLCAoaSArIGopLm1vZChzZWxmLCAxTCldKQoJCQl9CgkJfTsKCQlHcmFwaChlKS5zaW1wbGVHcmFwaAoJfQ==",
  function (_self, _aList) {
    let _e = [];
    _toDo_3(1n, _self, function (_i) {
      return _do_2(_aList, function (_j) {
        _addInPlace_2(_e, [_i, _mod_3(_hyphenMinus_2(_i, _j), _self, 1n)]);
        return _addInPlace_2(_e, [_i, _mod_3(_plusSign_2(_i, _j), _self, 1n)]);
      });
    });
    return _simpleGraph_1(_Graph_1(_e));
  },
], [
  ["completeBipartiteGraph"],
  ["self", "anInteger"],
  "eyA6c2VsZiA6YW5JbnRlZ2VyIHwKCQlsZXQgdSA9IDFMLnRvKHNlbGYpOwoJCWxldCB2ID0gKHNlbGYgKyAxTCkudG8oc2VsZiArIGFuSW50ZWdlcik7CgkJbGV0IGUgPSBbXTsKCQl1LmRvIHsgOmkgfAoJCQllLmFkZEFsbCEoCgkJCQl2LmNvbGxlY3QgeyA6aiB8CgkJCQkJW2ksIGpdCgkJCQl9CgkJCSkKCQl9OwoJCUdyYXBoKHUgKysgdiwgZSkKCX0=",
  function (_self, _anInteger) {
    let _u = _to_2(1n, _self);
    let _v = _to_2(_plusSign_2(_self, 1n), _plusSign_2(_self, _anInteger));
    let _e = [];
    _do_2(_u, function (_i) {
      return _addAllInPlace_2(
        _e,
        _collect_2(_v, function (_j) {
          return [_i, _j];
        }),
      );
    });
    return _Graph_2(_plusSignPlusSign_2(_u, _v), _e);
  },
], [
  ["completeGraph"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGVkZ2VMaXN0ID0gW107CgkJMUwudG9EbyhzZWxmKSB7IDppIHwKCQkJZWRnZUxpc3QuYWRkQWxsISgKCQkJCShpICsgMUwpLnRvKHNlbGYpLmNvbGxlY3QgeyA6aiB8CgkJCQkJW2ksIGpdCgkJCQl9CgkJCSkKCQl9OwoJCUdyYXBoKFsxTCAuLiBzZWxmXSwgZWRnZUxpc3QpCgl9",
  function (_self) {
    let _edgeList = [];
    _toDo_3(1n, _self, function (_i) {
      return _addAllInPlace_2(
        _edgeList,
        _collect_2(_to_2(_plusSign_2(_i, 1n), _self), function (_j) {
          return [_i, _j];
        }),
      );
    });
    return _Graph_2(_listRange_2(1n, _self), _edgeList);
  },
], [
  ["completeGraphDrawing"],
  ["self", "radius"],
  "eyA6c2VsZiA6cmFkaXVzIHwKCQlzZWxmLmNvbXBsZXRlR3JhcGguY2lyY3VsYXJHcmFwaFBsb3QoCgkJCSgKCQkJCXJhZGl1czogcmFkaXVzCgkJCSkKCQkpCgl9",
  function (_self, _radius) {
    return _circularGraphPlot_2(
      _completeGraph_1(_self),
      _Record_1([["radius", _radius]]),
    );
  },
], [
  ["crownGraph"],
  ["n"],
  "eyA6biB8CgkJbGV0IGEgPSBbMUwgLi4gbl07CgkJbGV0IGIgPSBhICsgbjsKCQlsZXQgdiA9IGEgKysgYjsKCQlsZXQgZSA9IFtdOwoJCTFMLnRvRG8obikgeyA6aSB8CgkJCTFMLnRvRG8obikgeyA6aiB8CgkJCQkoaSAhPSBqKS5pZlRydWUgewoJCQkJCWUuYWRkIShhW2ldIC0tLSBiW2pdKQoJCQkJfQoJCQl9CgkJfTsKCQlHcmFwaCh2LCBlKQoJfQ==",
  function (_n) {
    let _a = _listRange_2(1n, _n);
    let _b = _plusSign_2(_a, _n);
    let _v = _plusSignPlusSign_2(_a, _b);
    let _e = [];
    _toDo_3(1n, _n, function (_i) {
      return _toDo_3(1n, _n, function (_j) {
        return _ifTrue_2(_exclamationMarkEqualsSign_2(_i, _j), function () {
          return _addInPlace_2(
            _e,
            _hyphenMinusHyphenMinusHyphenMinus_2(_at_2(_a, _i), _at_2(_b, _j)),
          );
        });
      });
    });
    return _Graph_2(_v, _e);
  },
], [
  ["cubeGraph"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGsgPSAyTCBeIHNlbGY7CgkJbGV0IG0gPSAoayAtIDFMKS5pbnRlZ2VyTGVuZ3RoKDIpOwoJCWxldCBuID0gMEwudG9Db2xsZWN0KGsgLSAxTCkgeyA6ZWFjaCB8CgkJCWVhY2guaW50ZWdlckRpZ2l0cygyTCkucGFkTGVmdChbbV0sIDBMKQoJCX07CgkJbGV0IGUgPSBbXTsKCQkxTC50b0RvKGspIHsgOmkgfAoJCQlpLnRvRG8oaykgeyA6aiB8CgkJCQlsZXQgZCA9IG5baV0uaGFtbWluZ0Rpc3RhbmNlKG5bal0pOwoJCQkJKGQgPSAxTCkuaWZUcnVlIHsKCQkJCQllLmFkZCEoW2ksIGpdKQoJCQkJfQoJCQl9CgkJfTsKCQlHcmFwaChlKQoJfQ==",
  function (_self) {
    let _k = _circumflexAccent_2(2n, _self);
    let _m = _integerLength_2(_hyphenMinus_2(_k, 1n), 2n);
    let _n = _toCollect_3(0n, _hyphenMinus_2(_k, 1n), function (_each) {
      return _padLeft_3(_integerDigits_2(_each, 2n), [_m], 0n);
    });
    let _e = [];
    _toDo_3(1n, _k, function (_i) {
      return _toDo_3(_i, _k, function (_j) {
        let _d = _hammingDistance_2(_at_2(_n, _i), _at_2(_n, _j));
        return _ifTrue_2(_equalsSign_2(_d, 1n), function () {
          return _addInPlace_2(_e, [_i, _j]);
        });
      });
    });
    return _Graph_1(_e);
  },
], [
  ["cycleGraph"],
  ["self"],
  "eyA6c2VsZiB8CgkJMUwudG9Db2xsZWN0KHNlbGYpIHsgOmVhY2ggfAoJCQlbZWFjaCwgZWFjaCAlIHNlbGYgKyAxTF0KCQl9LkdyYXBoCgl9",
  function (_self) {
    return _Graph_1(_toCollect_3(1n, _self, function (_each) {
      return [_each, _plusSign_2(_percentSign_2(_each, _self), 1n)];
    }));
  },
], [
  ["cyclotomicGraph"],
  ["p"],
  "eyA6cCB8CgkJcC5pc1ByaW1lLmlmIHsKCQkJbGV0IHYgPSBbMUwgLi4gcF07CgkJCWxldCBlID0gW107CgkJCTFMLnRvQ29sbGVjdChwIC0gMUwpIHsgOmkgfAoJCQkJKGkgKyAxTCkudG9Db2xsZWN0KHApIHsgOmogfAoJCQkJCWlzQ3ViaWNSZXNpZHVlKGogLSBpLCBwKS5pZlRydWUgewoJCQkJCQllLmFkZCEoaSAtLS0gaikKCQkJCQl9CgkJCQl9CgkJCX07CgkJCUdyYXBoKHYsIGUpCgkJfSB7CgkJCXAuZXJyb3IoJ2N5Y2xvdG9taWNHcmFwaCcpCgkJfQoJfQ==",
  function (_p) {
    return _if_3(_isPrime_1(_p), function () {
      let _v = _listRange_2(1n, _p);
      let _e = [];
      _toCollect_3(1n, _hyphenMinus_2(_p, 1n), function (_i) {
        return _toCollect_3(_plusSign_2(_i, 1n), _p, function (_j) {
          return _ifTrue_2(
            _isCubicResidue_2(_hyphenMinus_2(_j, _i), _p),
            function () {
              return _addInPlace_2(
                _e,
                _hyphenMinusHyphenMinusHyphenMinus_2(_i, _j),
              );
            },
          );
        });
      });
      return _Graph_2(_v, _e);
    }, function () {
      return _error_2(_p, "cyclotomicGraph");
    });
  },
], [
  ["deBruijnGraph"],
  ["m", "n"],
  "eyA6bSA6biB8CgkJbGV0IG8gPSBuIC0gMUw7CgkJbGV0IGsgPSBtIF4gbjsKCQlsZXQgcyA9IDBMLnRvQ29sbGVjdChrIC0gMUwpIHsgOmkgfAoJCQlpLmludGVnZXJEaWdpdHMobSwgbikKCQl9OwoJCWxldCB2ID0gWzFMIC4uIGtdOwoJCWxldCBlID0gW107CgkJbGV0IHdpdGhMYWJlbHMgPSBmYWxzZTsKCQlbdiwgdl0udHVwbGVzRG8geyA6ZWFjaCB8CgkJCWxldCBbaSwgal0gPSBlYWNoOwoJCQlsZXQgW3AsIHFdID0gcy5hdEFsbChbaSwgal0pOwoJCQkocC5sYXN0KG8pID0gcS5maXJzdChvKSkuaWZUcnVlIHsKCQkJCWUuYWRkIShbaSwgal0pCgkJCX0KCQl9OwoJCWxldCBnID0gR3JhcGgodiwgZSk7CgkJd2l0aExhYmVscy5pZlRydWUgewoJCQlnLnZlcnRleExhYmVscyA6PSBzLmNvbGxlY3QgeyA6ZWFjaCB8CgkJCQllYWNoLmNvbGxlY3QoaW50ZWdlclN0cmluZy8xKS5zdHJpbmdDYXRlbmF0ZQoJCQl9CgkJfTsKCQlnCgl9",
  function (_m, _n) {
    let _o = _hyphenMinus_2(_n, 1n);
    let _k = _circumflexAccent_2(_m, _n);
    let _s = _toCollect_3(0n, _hyphenMinus_2(_k, 1n), function (_i) {
      return _integerDigits_3(_i, _m, _n);
    });
    let _v = _listRange_2(1n, _k);
    let _e = [];
    let _withLabels = false;
    _tuplesDo_2([_v, _v], function (_each) {
      let __SplVar8 = _assertIsOfSize_2(_each, 2n);
      let _i = _at_2(__SplVar8, 1n);
      let _j = _at_2(__SplVar8, 2n);
      let __SplVar9 = _assertIsOfSize_2(_atAll_2(_s, [_i, _j]), 2n);
      let _p = _at_2(__SplVar9, 1n);
      let _q = _at_2(__SplVar9, 2n);
      return _ifTrue_2(
        _equalsSign_2(_last_2(_p, _o), _first_2(_q, _o)),
        function () {
          return _addInPlace_2(_e, [_i, _j]);
        },
      );
    });
    let _g = _Graph_2(_v, _e);
    _ifTrue_2(_withLabels, function () {
      return _vertexLabelsMutateInPlace_2(
        _g,
        _collect_2(_s, function (_each) {
          return _stringCatenate_1(_collect_2(_each, _integerString_1));
        }),
      );
    });
    return _g;
  },
], [
  ["hammingGraph"],
  ["d", "q"],
  "eyA6ZCA6cSB8CgkJbGV0IGsgPSBxIF4gZDsKCQlsZXQgcyA9IFsxTCAuLiBxXS50dXBsZXMoZCk7CgkJbGV0IHYgPSBbMUwgLi4ga107CgkJbGV0IGUgPSBbXTsKCQkxTC50b0RvKGspIHsgOmkgfAoJCQkoaSArIDFMKS50b0RvKGspIHsgOmogfAoJCQkJbGV0IHAgPSBzW2ldOwoJCQkJbGV0IHEgPSBzW2pdOwoJCQkJKHAuaGFtbWluZ0Rpc3RhbmNlKHEpID0gMUwpLmlmVHJ1ZSB7CgkJCQkJZS5hZGQhKFtpLCBqXSkKCQkJCX0KCQkJfQoJCX07CgkJR3JhcGgodiwgZSkKCX0=",
  function (_d, _q) {
    let _k = _circumflexAccent_2(_q, _d);
    let _s = _tuples_2(_listRange_2(1n, _q), _d);
    let _v = _listRange_2(1n, _k);
    let _e = [];
    _toDo_3(1n, _k, function (_i) {
      return _toDo_3(_plusSign_2(_i, 1n), _k, function (_j) {
        let _p = _at_2(_s, _i);
        let _q = _at_2(_s, _j);
        return _ifTrue_2(
          _equalsSign_2(_hammingDistance_2(_p, _q), 1n),
          function () {
            return _addInPlace_2(_e, [_i, _j]);
          },
        );
      });
    });
    return _Graph_2(_v, _e);
  },
], [
  ["hararyGraph"],
  ["k", "n"],
  "eyA6ayA6biB8CgkJaGFyYXJ5R3JhcGhFZGdlTGlzdChrLCBuKS5HcmFwaAoJfQ==",
  function (_k, _n) {
    return _Graph_1(_hararyGraphEdgeList_2(_k, _n));
  },
], [
  ["hararyGraphEdgeList"],
  ["k", "n"],
  "eyA6ayA6biB8CgkJay5pc0V2ZW4uaWYgewoJCQlsZXQgbSA9IGsgLy8gMkw7CgkJCWxldCBlID0gW107CgkJCTFMLnRvRG8obikgeyA6aSB8CgkJCQkxTC50b0RvKG0pIHsgOmogfAoJCQkJCWxldCB6ID0gKGkgKyBqKS5tb2QobiwgMUwpOwoJCQkJCWUuYWRkIShbaSwgel0pCgkJCQl9CgkJCX07CgkJCWUKCQl9IHsKCQkJKAoJCQkJay5pc09kZCAmIHsKCQkJCQluLmlzRXZlbgoJCQkJfQoJCQkpLmlmIHsKCQkJCWxldCBlID0gaGFyYXJ5R3JhcGhFZGdlTGlzdChrIC0gMUwsIG4pOwoJCQkJbGV0IG0gPSBuIC8vIDI7CgkJCQkxTC50b0RvKG0pIHsgOmkgfAoJCQkJCWUuYWRkIShbaSwgaSArIG1dKQoJCQkJfTsKCQkJCWUKCQkJfSB7CgkJCQlsZXQgZSA9IGhhcmFyeUdyYXBoRWRnZUxpc3QoayAtIDFMLCBuKTsKCQkJCWxldCBtID0gayAvLyAyOwoJCQkJMUwudG9EbygobiAtIDFMKSAvLyAyTCArIDFMKSB7IDppIHwKCQkJCQlsZXQgeiA9IChpICsgKG4gKyAxTCAvLyAyTCkpLm1vZChuLCAxTCk7CgkJCQkJZS5hZGQhKFtpLCB6XSkKCQkJCX07CgkJCQllCgkJCX0KCQl9Cgl9",
  function (_k, _n) {
    return _if_3(_isEven_1(_k), function () {
      let _m = _solidusSolidus_2(_k, 2n);
      let _e = [];
      _toDo_3(1n, _n, function (_i) {
        return _toDo_3(1n, _m, function (_j) {
          let _z = _mod_3(_plusSign_2(_i, _j), _n, 1n);
          return _addInPlace_2(_e, [_i, _z]);
        });
      });
      return _e;
    }, function () {
      return _if_3(
        _ampersand_2(_isOdd_1(_k), function () {
          return _isEven_1(_n);
        }),
        function () {
          let _e = _hararyGraphEdgeList_2(_hyphenMinus_2(_k, 1n), _n);
          let _m = _solidusSolidus_2(_n, 2n);
          _toDo_3(1n, _m, function (_i) {
            return _addInPlace_2(_e, [_i, _plusSign_2(_i, _m)]);
          });
          return _e;
        },
        function () {
          let _e = _hararyGraphEdgeList_2(_hyphenMinus_2(_k, 1n), _n);
          let _m = _solidusSolidus_2(_k, 2n);
          _toDo_3(
            1n,
            _plusSign_2(_solidusSolidus_2(_hyphenMinus_2(_n, 1n), 2n), 1n),
            function (_i) {
              let _z = _mod_3(
                _plusSign_2(_i, _solidusSolidus_2(_plusSign_2(_n, 1n), 2n)),
                _n,
                1n,
              );
              return _addInPlace_2(_e, [_i, _z]);
            },
          );
          return _e;
        },
      );
    });
  },
], [
  ["johnsonGraph"],
  ["n", "k"],
  "eyA6biA6ayB8CgkJbGV0IGMgPSBjb21iaW5hdGlvbnMobiwgayk7CgkJbGV0IHYgPSBbMUwgLi4gYy5zaXplXTsKCQlsZXQgZSA9IHYuY29tYmluYXRpb25zKDIpLnNlbGVjdCB7IDp4IHwKCQkJbGV0IFtpLCBqXSA9IHg7CgkJCWNbaV0uaW50ZXJzZWN0aW9uKGNbal0pLnNpemUgPSAoayAtIDEpCgkJfTsKCQlHcmFwaCh2LCBlKQoJfQ==",
  function (_n, _k) {
    let _c = _combinations_2(_n, _k);
    let _v = _listRange_2(1n, _size_1(_c));
    let _e = _select_2(_combinations_2(_v, 2n), function (_x) {
      let __SplVar10 = _assertIsOfSize_2(_x, 2n);
      let _i = _at_2(__SplVar10, 1n);
      let _j = _at_2(__SplVar10, 2n);
      return _equalsSign_2(
        _size_1(_intersection_2(_at_2(_c, _i), _at_2(_c, _j))),
        _hyphenMinus_2(_k, 1n),
      );
    });
    return _Graph_2(_v, _e);
  },
], [
  ["kingGraph"],
  ["m", "n"],
  "eyA6bSA6biB8CgkJbQoJCS5wYXRoR3JhcGgKCQkuZ3JhcGhQcm9kdWN0KAoJCQluLnBhdGhHcmFwaCwKCQkJJ05vcm1hbCcKCQkpCgl9",
  function (_m, _n) {
    return _graphProduct_3(_pathGraph_1(_m), _pathGraph_1(_n), "Normal");
  },
], [
  ["kingGraph"],
  ["m"],
  "eyA6bSB8CgkJa2luZ0dyYXBoKG0sIG0pCgl9",
  function (_m) {
    return _kingGraph_2(_m, _m);
  },
], [
  ["knightGraph"],
  ["m", "n"],
  "eyA6bSA6biB8CgkJbGV0IGQgPSA1LjAuc3FydDsKCQlsZXQgYyA9IHsgOmkgOmogfAoJCQlbaSwgal0KCQl9LnRhYmxlKDFMLnRvKG0pLCAxTC50byhuKSkuY2F0ZW5hdGU7CgkJbGV0IGUgPSBbXTsKCQkxTC50b0RvKG0gKiBuKSB7IDppIHwKCQkJKGkgKyAxTCkudG9EbyhtICogbikgeyA6aiB8CgkJCQlldWNsaWRlYW5EaXN0YW5jZShjW2ldLCBjW2pdKQoJCQkJLmlzVmVyeUNsb3NlKGQpLmlmVHJ1ZSB7CgkJCQkJZS5hZGQhKGkgLS0tIGopCgkJCQl9CgkJCX0KCQl9OwoJCWxldCBnID0gR3JhcGgoWzFMIC4uIG0gKiBuXSwgZSk7CgkJZy52ZXJ0ZXhDb29yZGluYXRlcyA6PSBjOwoJCWcKCX0=",
  function (_m, _n) {
    let _d = _sqrt_1(5.0);
    let _c = _catenate_1(_table_3(
      function (_i, _j) {
        return [_i, _j];
      },
      _to_2(1n, _m),
      _to_2(1n, _n),
    ));
    let _e = [];
    _toDo_3(1n, _asterisk_2(_m, _n), function (_i) {
      return _toDo_3(_plusSign_2(_i, 1n), _asterisk_2(_m, _n), function (_j) {
        return _ifTrue_2(
          _isVeryClose_2(
            _euclideanDistance_2(_at_2(_c, _i), _at_2(_c, _j)),
            _d,
          ),
          function () {
            return _addInPlace_2(
              _e,
              _hyphenMinusHyphenMinusHyphenMinus_2(_i, _j),
            );
          },
        );
      });
    });
    let _g = _Graph_2(_listRange_2(1n, _asterisk_2(_m, _n)), _e);
    _vertexCoordinatesMutateInPlace_2(_g, _c);
    return _g;
  },
], [
  ["knightGraph"],
  ["m"],
  "eyA6bSB8CgkJa25pZ2h0R3JhcGgobSwgbSkKCX0=",
  function (_m) {
    return _knightGraph_2(_m, _m);
  },
], [
  ["paleyGraph"],
  ["p"],
  "eyA6cCB8CgkJbGV0IHYgPSBbMUwgLi4gcF07CgkJbGV0IGUgPSBbXTsKCQkxTC50b0NvbGxlY3QocCAtIDFMKSB7IDppIHwKCQkJKGkgKyAxTCkudG9Db2xsZWN0KHApIHsgOmogfAoJCQkJaXNRdWFkcmF0aWNSZXNpZHVlKGogLSBpLCBwKS5pZlRydWUgewoJCQkJCWUuYWRkIShpIC0tLSBqKQoJCQkJfQoJCQl9CgkJfTsKCQlHcmFwaCh2LCBlKQoJfQ==",
  function (_p) {
    let _v = _listRange_2(1n, _p);
    let _e = [];
    _toCollect_3(1n, _hyphenMinus_2(_p, 1n), function (_i) {
      return _toCollect_3(_plusSign_2(_i, 1n), _p, function (_j) {
        return _ifTrue_2(
          _isQuadraticResidue_2(_hyphenMinus_2(_j, _i), _p),
          function () {
            return _addInPlace_2(
              _e,
              _hyphenMinusHyphenMinusHyphenMinus_2(_i, _j),
            );
          },
        );
      });
    });
    return _Graph_2(_v, _e);
  },
], [
  ["panGraph"],
  ["n"],
  "eyA6biB8CgkJbGV0IG0gPSBuICsgMUw7CgkJbGV0IHYgPSBbMUwgLi4gbV07CgkJbGV0IGUgPSAxTC50b0NvbGxlY3QobikgeyA6ZWFjaCB8CgkJCVtlYWNoLCBlYWNoICUgbiArIDFMXQoJCX0gKysgW1sxTCwgbV1dOwoJCUdyYXBoKHYsIGUpCgl9",
  function (_n) {
    let _m = _plusSign_2(_n, 1n);
    let _v = _listRange_2(1n, _m);
    let _e = _plusSignPlusSign_2(
      _toCollect_3(1n, _n, function (_each) {
        return [_each, _plusSign_2(_percentSign_2(_each, _n), 1n)];
      }),
      [[1n, _m]],
    );
    return _Graph_2(_v, _e);
  },
], [
  ["pathGraph"],
  ["self"],
  "eyA6c2VsZiB8CgkJMUwudG9Db2xsZWN0KHNlbGYgLSAxTCkgeyA6ZWFjaCB8CgkJCVtlYWNoLCBlYWNoICsgMUxdCgkJfS5HcmFwaAoJfQ==",
  function (_self) {
    return _Graph_1(
      _toCollect_3(1n, _hyphenMinus_2(_self, 1n), function (_each) {
        return [_each, _plusSign_2(_each, 1n)];
      }),
    );
  },
], [
  ["petersenGraph"],
  ["n", "k"],
  "eyA6biA6ayB8CgkJKGsgPCAobiAvIDJMKSkuaWYgewoJCQlsZXQgdSA9IFsxTCAuLiBuXTsKCQkJbGV0IHYgPSBbbiArIDFMIC4uIG4gKyBuXTsKCQkJbGV0IGUgPSAxTC50b0NvbGxlY3QobikgeyA6aSB8CgkJCQlsZXQgYSA9IChpICsgMUwpLm1vZChuLCAxTCk7CgkJCQlsZXQgYiA9IChpICsgaykubW9kKG4sIDFMKTsKCQkJCVsKCQkJCQlbdVtpXSwgdVthXV0sCgkJCQkJW3VbaV0sIHZbaV1dLAoJCQkJCVt2W2ldLCB2W2JdXQoJCQkJXQoJCQl9OwoJCQlHcmFwaCh1ICsrIHYsIGUuY2F0ZW5hdGUpCgkJfSB7CgkJCVtuLCBrXS5lcnJvcigncGV0ZXJzZW5HcmFwaDogayA+IG4vMicpCgkJfQoJfQ==",
  function (_n, _k) {
    return _if_3(_lessThanSign_2(_k, _solidus_2(_n, 2n)), function () {
      let _u = _listRange_2(1n, _n);
      let _v = _listRange_2(_plusSign_2(_n, 1n), _plusSign_2(_n, _n));
      let _e = _toCollect_3(1n, _n, function (_i) {
        let _a = _mod_3(_plusSign_2(_i, 1n), _n, 1n);
        let _b = _mod_3(_plusSign_2(_i, _k), _n, 1n);
        return [
          [_at_2(_u, _i), _at_2(_u, _a)],
          [_at_2(_u, _i), _at_2(_v, _i)],
          [_at_2(_v, _i), _at_2(_v, _b)],
        ];
      });
      return _Graph_2(_plusSignPlusSign_2(_u, _v), _catenate_1(_e));
    }, function () {
      return _error_2([_n, _k], "petersenGraph: k > n/2");
    });
  },
], [
  ["prismGraph"],
  ["n"],
  "eyA6biB8CgkJcGV0ZXJzZW5HcmFwaChuLCAxTCkKCX0=",
  function (_n) {
    return _petersenGraph_2(_n, 1n);
  },
], [
  ["ringLatticeGraph"],
  ["n", "k"],
  "eyA6biA6ayB8CgkJay5pc0V2ZW4uaWYgewoJCQlsZXQgbSA9IGsgLy8gMkw7CgkJCWxldCB2ID0gWzFMIC4uIG5dOwoJCQlsZXQgZSA9IHYuY29sbGVjdCB7IDppIHwKCQkJCTFMLnRvQ29sbGVjdChtKSB7IDpqIHwKCQkJCQlbaSwgKGkgKyBqKS5tb2QobiwgMUwpXQoJCQkJfQoJCQl9LmNhdGVuYXRlOwoJCQlHcmFwaCh2LCBlKQoJCX0gewoJCQlbbiwga10uZXJyb3IoJ3JpbmdMYXR0aWNlR3JhcGg6IGsgbm90IGV2ZW4nKQoJCX0KCX0=",
  function (_n, _k) {
    return _if_3(_isEven_1(_k), function () {
      let _m = _solidusSolidus_2(_k, 2n);
      let _v = _listRange_2(1n, _n);
      let _e = _catenate_1(_collect_2(_v, function (_i) {
        return _toCollect_3(1n, _m, function (_j) {
          return [_i, _mod_3(_plusSign_2(_i, _j), _n, 1n)];
        });
      }));
      return _Graph_2(_v, _e);
    }, function () {
      return _error_2([_n, _k], "ringLatticeGraph: k not even");
    });
  },
], [
  ["rookGraph"],
  ["m", "n"],
  "eyA6bSA6biB8CgkJbS5jb21wbGV0ZUdyYXBoCgkJLmdyYXBoUHJvZHVjdCgKCQkJbi5jb21wbGV0ZUdyYXBoCgkJKQoJfQ==",
  function (_m, _n) {
    return _graphProduct_2(_completeGraph_1(_m), _completeGraph_1(_n));
  },
], [
  ["rookGraph"],
  ["m"],
  "eyA6bSB8CgkJcm9va0dyYXBoKG0sIG0pCgl9",
  function (_m) {
    return _rookGraph_2(_m, _m);
  },
], [
  ["stackedBookGraph"],
  ["m", "n"],
  "eyA6bSA6biB8CgkJKG0gKyAxTCkuc3RhckdyYXBoLmdyYXBoUHJvZHVjdCgKCQkJbi5wYXRoR3JhcGgKCQkpCgl9",
  function (_m, _n) {
    return _graphProduct_2(_starGraph_1(_plusSign_2(_m, 1n)), _pathGraph_1(_n));
  },
], [
  ["starGraph"],
  ["self"],
  "eyA6c2VsZiB8CgkJMkwudG9Db2xsZWN0KHNlbGYpIHsgOmVhY2ggfAoJCQlbMUwsIGVhY2hdCgkJfS5HcmFwaAoJfQ==",
  function (_self) {
    return _Graph_1(_toCollect_3(2n, _self, function (_each) {
      return [1n, _each];
    }));
  },
], [
  ["wheelGraph"],
  ["self"],
  "eyA6c2VsZiB8CgkJKHNlbGYgPCA0TCkuaWYgewoJCQlzZWxmLmVycm9yKCdJbnRlZ2VyPj53aGVlbEdyYXBoOiBuIDwgNCcpCgkJfSB7CgkJCWxldCBjeWNsZSA9IDJMLnRvQ29sbGVjdChzZWxmKSB7IDplYWNoIHwKCQkJCVtlYWNoLCAoZWFjaCA9IHNlbGYpLmlmIHsgMkwgfSB7IGVhY2ggKyAxTCB9XQoJCQl9OwoJCQlsZXQgc3RhciA9IDJMLnRvQ29sbGVjdChzZWxmKSB7IDplYWNoIHwKCQkJCVsxTCwgZWFjaF0KCQkJfTsKCQkJKGN5Y2xlICsrIHN0YXIpLkdyYXBoCgkJfQoJfQ==",
  function (_self) {
    return _if_3(_lessThanSign_2(_self, 4n), function () {
      return _error_2(_self, "Integer>>wheelGraph: n < 4");
    }, function () {
      let _cycle = _toCollect_3(2n, _self, function (_each) {
        return [
          _each,
          _if_3(_equalsSign_2(_each, _self), function () {
            return 2n;
          }, function () {
            return _plusSign_2(_each, 1n);
          }),
        ];
      });
      let _star = _toCollect_3(2n, _self, function (_each) {
        return [1n, _each];
      });
      return _Graph_1(_plusSignPlusSign_2(_cycle, _star));
    });
  },
]]);
_declareMethodList_3(["List"], "Graph", [[
  ["canonicalEdgeList"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHZlcnRleExpc3QgPSBzZWxmLmNvbGxlY3RDYXRlbmF0ZSh2ZXJ0ZXhMaXN0LzEpLnVuaXF1ZSg9PSk7CgkJbGV0IHJlbmFtZVRhYmxlID0gdmVydGV4TGlzdC5jb2xsZWN0IHsgOnZlcnRleCB8CgkJCXZlcnRleCAtPiB2ZXJ0ZXhMaXN0LmluZGV4T2YodmVydGV4KQoJCX0uTWFwOwoJCXNlbGYuY29sbGVjdCB7IDplYWNoIHwKCQkJZWFjaC5yZW5hbWUocmVuYW1lVGFibGUpCgkJfQoJfQ==",
  function (_self) {
    let _vertexList = _unique_2(
      _collectCatenate_2(_self, _vertexList_1),
      _equalsSignEqualsSign_2,
    );
    let _renameTable = _Map_1(_collect_2(_vertexList, function (_vertex) {
      return _hyphenMinusGreaterThanSign_2(
        _vertex,
        _indexOf_2(_vertexList, _vertex),
      );
    }));
    return _collect_2(_self, function (_each) {
      return _rename_2(_each, _renameTable);
    });
  },
], [
  ["edgeList"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2xsZWN0KEVkZ2UvMSkKCX0=",
  function (_self) {
    return _collect_2(_self, _Edge_1);
  },
], [
  ["gridGraph"],
  ["shape"],
  "eyA6c2hhcGUgfAoJCWxldCBrID0gc2hhcGUucHJvZHVjdDsKCQlsZXQgdiA9IGsuaW90YTsKCQlsZXQgYyA9IDFMLnRvQ29sbGVjdChrKSB7IDppIHwKCQkJc2hhcGUuY2FydGVzaWFuSW5kZXgoaSkKCQl9OwoJCWxldCBlID0gW107CgkJMUwudG9EbyhrKSB7IDppIHwKCQkJKGkgKyAxTCkudG9EbyhrKSB7IDpqIHwKCQkJCSgoY1tqXSAtIGNbaV0pLmFicy5zdW0gPSAxTCkuaWZUcnVlIHsKCQkJCQllLmFkZCEoW2ksIGpdKQoJCQkJfQoJCQl9CgkJfTsKCQlHcmFwaCh2LCBlKQoJfQ==",
  function (_shape) {
    let _k = _product_1(_shape);
    let _v = _iota_1(_k);
    let _c = _toCollect_3(1n, _k, function (_i) {
      return _cartesianIndex_2(_shape, _i);
    });
    let _e = [];
    _toDo_3(1n, _k, function (_i) {
      return _toDo_3(_plusSign_2(_i, 1n), _k, function (_j) {
        return _ifTrue_2(
          _equalsSign_2(
            _sum_1(_abs_1(_hyphenMinus_2(_at_2(_c, _j), _at_2(_c, _i)))),
            1n,
          ),
          function () {
            return _addInPlace_2(_e, [_i, _j]);
          },
        );
      });
    });
    return _Graph_2(_v, _e);
  },
], [
  ["torusGraph"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2xsZWN0KAoJCQljeWNsZUdyYXBoLzEKCQkpLnJlZHVjZSgKCQkJZ3JhcGhQcm9kdWN0LzIKCQkpCgl9",
  function (_self) {
    return _reduce_2(_collect_2(_self, _cycleGraph_1), _graphProduct_2);
  },
]]);
_declareMethodList_3(["Function"], "Graph", [[
  ["edgeCountGraph"],
  ["self/2", "isDirected", "vertexList"],
  "eyA6c2VsZi8yIDppc0RpcmVjdGVkIDp2ZXJ0ZXhMaXN0IHwKCQlsZXQgZWRnZUxpc3QgPSBbXTsKCQlsZXQgdiA9IHZlcnRleExpc3Q7CgkJbGV0IGsgPSB2ZXJ0ZXhMaXN0LnNpemU7CgkJbGV0IGFkZEVkZ2UgPSB7IDppIDpqIHwKCQkJaXNEaXJlY3RlZC5pZiB7CgkJCQllZGdlTGlzdC5hZGQhKHZbaV0gLS0+IHZbal0pCgkJCX0gewoJCQkJKGkgPD0gaikuaWZUcnVlIHsKCQkJCQllZGdlTGlzdC5hZGQhKFt2W2ldLCB2W2pdXSkKCQkJCX0KCQkJfQoJCX07CgkJMUwudG9EbyhrKSB7IDppIHwKCQkJMUwudG9EbyhrKSB7IDpqIHwKCQkJCWxldCBuID0gc2VsZih2W2ldLCB2W2pdKTsKCQkJCW4udGltZXNSZXBlYXQgewoJCQkJCWFkZEVkZ2UoaSwgaikKCQkJCX0KCQkJfQoJCX07CgkJR3JhcGgodmVydGV4TGlzdCwgZWRnZUxpc3QpCgl9",
  function (_self_2, _isDirected, _vertexList) {
    sl.splArityCheck(
      _self_2,
      2,
      "Function definition: _self_2, _isDirected, _vertexList",
    );

    let _edgeList = [];
    let _v = _vertexList;
    let _k = _size_1(_vertexList);
    let _addEdge_2 = function (_i, _j) {
      return _if_3(_isDirected, function () {
        return _addInPlace_2(
          _edgeList,
          _hyphenMinusHyphenMinusGreaterThanSign_2(
            _at_2(_v, _i),
            _at_2(_v, _j),
          ),
        );
      }, function () {
        return _ifTrue_2(_lessThanSignEqualsSign_2(_i, _j), function () {
          return _addInPlace_2(_edgeList, [_at_2(_v, _i), _at_2(_v, _j)]);
        });
      });
    };
    sl.splArityCheck(
      _addEdge_2,
      2,
      "Initializer: _addEdge_2",
    );
    _toDo_3(1n, _k, function (_i) {
      return _toDo_3(1n, _k, function (_j) {
        let _n = _self_2(_at_2(_v, _i), _at_2(_v, _j));
        return _timesRepeat_2(_n, function () {
          return _addEdge_2(_i, _j);
        });
      });
    });
    return _Graph_2(_vertexList, _edgeList);
  },
], [
  ["relationGraph"],
  ["self/2", "isDirected", "vertexList"],
  "eyA6c2VsZi8yIDppc0RpcmVjdGVkIDp2ZXJ0ZXhMaXN0IHwKCQlsZXQgZWRnZUxpc3QgPSBbXTsKCQlsZXQgdiA9IHZlcnRleExpc3Q7CgkJbGV0IGsgPSB2ZXJ0ZXhMaXN0LnNpemU7CgkJbGV0IGFkZEVkZ2UgPSB7IDppIDpqIHwKCQkJaXNEaXJlY3RlZC5pZiB7CgkJCQllZGdlTGlzdC5hZGQhKHZbaV0gLS0+IHZbal0pCgkJCX0gewoJCQkJKGkgPD0gaikuaWZUcnVlIHsKCQkJCQllZGdlTGlzdC5hZGQhKFt2W2ldLCB2W2pdXSkKCQkJCX0KCQkJfQoJCX07CgkJMS50b0RvKGspIHsgOmkgfAoJCQkxLnRvRG8oaykgeyA6aiB8CgkJCQlzZWxmKHZbaV0sIHZbal0pLmlmVHJ1ZSB7CgkJCQkJYWRkRWRnZShpLCBqKQoJCQkJfQoJCQl9CgkJfTsKCQlHcmFwaCh2ZXJ0ZXhMaXN0LCBlZGdlTGlzdCkKCX0=",
  function (_self_2, _isDirected, _vertexList) {
    sl.splArityCheck(
      _self_2,
      2,
      "Function definition: _self_2, _isDirected, _vertexList",
    );

    let _edgeList = [];
    let _v = _vertexList;
    let _k = _size_1(_vertexList);
    let _addEdge_2 = function (_i, _j) {
      return _if_3(_isDirected, function () {
        return _addInPlace_2(
          _edgeList,
          _hyphenMinusHyphenMinusGreaterThanSign_2(
            _at_2(_v, _i),
            _at_2(_v, _j),
          ),
        );
      }, function () {
        return _ifTrue_2(_lessThanSignEqualsSign_2(_i, _j), function () {
          return _addInPlace_2(_edgeList, [_at_2(_v, _i), _at_2(_v, _j)]);
        });
      });
    };
    sl.splArityCheck(
      _addEdge_2,
      2,
      "Initializer: _addEdge_2",
    );
    _toDo_3(1n, _k, function (_i) {
      return _toDo_3(1n, _k, function (_j) {
        return _ifTrue_2(_self_2(_at_2(_v, _i), _at_2(_v, _j)), function () {
          return _addEdge_2(_i, _j);
        });
      });
    });
    return _Graph_2(_vertexList, _edgeList);
  },
]]);
_declareMethodList_3(["List"], "Graph", [[
  ["Graph"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGVkZ2VMaXN0ID0gc2VsZi5lZGdlTGlzdDsKCQlsZXQgdmVydGV4TGlzdCA9IFtdOwoJCWVkZ2VMaXN0LmRvIHsgOmVhY2ggfAoJCQl2ZXJ0ZXhMaXN0LmFkZCEoZWFjaFsxXSk7CgkJCXZlcnRleExpc3QuYWRkIShlYWNoWzJdKQoJCX07CgkJR3JhcGgodmVydGV4TGlzdC51bmlxdWUoPT0pLCBlZGdlTGlzdCkKCX0=",
  function (_self) {
    let _edgeList = _edgeList_1(_self);
    let _vertexList = [];
    _do_2(_edgeList, function (_each) {
      _addInPlace_2(_vertexList, _at_2(_each, 1n));
      return _addInPlace_2(_vertexList, _at_2(_each, 2n));
    });
    return _Graph_2(_unique_2(_vertexList, _equalsSignEqualsSign_2), _edgeList);
  },
], [
  ["adjacencyGraph"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc1NxdWFyZU1hdHJpeC5pZiB7CgkJCWxldCBpc0RpcmVjdGVkID0gc2VsZi5pc1N5bW1ldHJpY01hdHJpeC5ub3Q7CgkJCXsgOmkgOmogfAoJCQkJc2VsZltpXVtqXQoJCQl9LmVkZ2VDb3VudEdyYXBoKGlzRGlyZWN0ZWQsIHNlbGYuc2l6ZS5pb3RhKQoJCX0gewoJCQlzZWxmLmVycm9yKCdMaXN0Pj5hZGphY2VuY3lHcmFwaDogbm90IGEgc3F1YXJlIG1hdHJpeCcpCgkJfQoJfQ==",
  function (_self) {
    return _if_3(_isSquareMatrix_1(_self), function () {
      let _isDirected = _not_1(_isSymmetricMatrix_1(_self));
      return _edgeCountGraph_3(
        function (_i, _j) {
          return _at_2(_at_2(_self, _i), _j);
        },
        _isDirected,
        _iota_1(_size_1(_self)),
      );
    }, function () {
      return _error_2(_self, "List>>adjacencyGraph: not a square matrix");
    });
  },
], [
  ["incidenceGraph"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi50cmFuc3Bvc2UuY29sbGVjdCB7IDplYWNoIHwKCQkJbGV0IGkgPSBlYWNoLmRldGVjdEluZGljZXMoaXNOb25aZXJvLzEpOwoJCQllYWNoLmF0QWxsKGkpLmNhc2VPZigKCQkJCVsKCQkJCQlbMl0gLT4geyBpWzFdIC0tLSBpWzFdIH0sCgkJCQkJWy0yXSAtPiB7IGlbMV0gLS0+IGlbMV0gfSwKCQkJCQlbMSwgMV0gLT4geyBpWzFdIC0tLSBpWzJdIH0sCgkJCQkJWy0xLCAxXSAtPiB7IGlbMV0gLS0+IGlbMl0gfSwKCQkJCQlbMSwgLTFdIC0+IHsgaVsyXSAtLT4gaVsxXSB9CgkJCQldCgkJCSkKCQl9LkdyYXBoCgl9",
  function (_self) {
    return _Graph_1(_collect_2(_transpose_1(_self), function (_each) {
      let _i = _detectIndices_2(_each, _isNonZero_1);
      return _caseOf_2(_atAll_2(_each, _i), [
        _hyphenMinusGreaterThanSign_2([2n], function () {
          return _hyphenMinusHyphenMinusHyphenMinus_2(
            _at_2(_i, 1n),
            _at_2(_i, 1n),
          );
        }),
        _hyphenMinusGreaterThanSign_2([-2n], function () {
          return _hyphenMinusHyphenMinusGreaterThanSign_2(
            _at_2(_i, 1n),
            _at_2(_i, 1n),
          );
        }),
        _hyphenMinusGreaterThanSign_2([1n, 1n], function () {
          return _hyphenMinusHyphenMinusHyphenMinus_2(
            _at_2(_i, 1n),
            _at_2(_i, 2n),
          );
        }),
        _hyphenMinusGreaterThanSign_2([-1n, 1n], function () {
          return _hyphenMinusHyphenMinusGreaterThanSign_2(
            _at_2(_i, 1n),
            _at_2(_i, 2n),
          );
        }),
        _hyphenMinusGreaterThanSign_2([1n, -1n], function () {
          return _hyphenMinusHyphenMinusGreaterThanSign_2(
            _at_2(_i, 2n),
            _at_2(_i, 1n),
          );
        }),
      ]);
    }));
  },
], [
  ["kirchhoffGraph"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc1NxdWFyZU1hdHJpeC5pZiB7CgkJCWxldCBpc0RpcmVjdGVkID0gc2VsZi5pc1N5bW1ldHJpY01hdHJpeC5ub3Q7CgkJCXsgOmkgOmogfAoJCQkJKHNlbGZbaV1bal0gPSAtMSkuYm9vbGUKCQkJfS5lZGdlQ291bnRHcmFwaChpc0RpcmVjdGVkLCBzZWxmLnNpemUuaW90YSkKCQl9IHsKCQkJc2VsZi5lcnJvcignTGlzdD4+a2lyY2hob2ZmR3JhcGg6IG5vdCBhIHNxdWFyZSBtYXRyaXgnKQoJCX0KCX0=",
  function (_self) {
    return _if_3(_isSquareMatrix_1(_self), function () {
      let _isDirected = _not_1(_isSymmetricMatrix_1(_self));
      return _edgeCountGraph_3(
        function (_i, _j) {
          return _boole_1(_equalsSign_2(_at_2(_at_2(_self, _i), _j), -1n));
        },
        _isDirected,
        _iota_1(_size_1(_self)),
      );
    }, function () {
      return _error_2(_self, "List>>kirchhoffGraph: not a square matrix");
    });
  },
], [
  ["weightedAdjacencyGraph"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IG0gPSBzZWxmLmRlZXBDb2xsZWN0IHsgOmVhY2ggfAoJCQkoZWFjaCA9IEluZmluaXR5KS5pZiB7IDAgfSB7IDEgfQoJCX07CgkJbGV0IGcgPSBtLmFkamFjZW5jeUdyYXBoOwoJCWxldCB3ID0gZy5lZGdlTGlzdC5jb2xsZWN0IHsgOmVhY2ggfAoJCQlsZXQgW2ksIGpdID0gZWFjaDsKCQkJc2VsZltpXVtqXQoJCX07CgkJZy5lZGdlV2VpZ2h0cyEodyk7CgkJZwoJfQ==",
  function (_self) {
    let _m = _deepCollect_2(_self, function (_each) {
      return _if_3(_equalsSign_2(_each, Infinity), function () {
        return 0n;
      }, function () {
        return 1n;
      });
    });
    let _g = _adjacencyGraph_1(_m);
    let _w = _collect_2(_edgeList_1(_g), function (_each) {
      let __SplVar11 = _assertIsOfSize_2(_each, 2n);
      let _i = _at_2(__SplVar11, 1n);
      let _j = _at_2(__SplVar11, 2n);
      return _at_2(_at_2(_self, _i), _j);
    });
    _edgeWeightsInPlace_2(_g, _w);
    return _g;
  },
]]);
_declareMethodList_3(["String"], "Graph", [[
  ["dotLayout"],
  ["dotSource", "outputFormat", "layoutEngine"],
  "eyA6ZG90U291cmNlIDpvdXRwdXRGb3JtYXQgOmxheW91dEVuZ2luZSB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gaW1wb3J0KAoJCQknLi4vaW50ZXJwcmV0ZXIvbGlicmFyaWVzL3Njc3ludGgtd2FzbS1idWlsZHMvbGliL2V4dC9ncmFwaHZpei5qcycKCQkpLnRoZW4oCgkJCWZ1bmN0aW9uICh7IEdyYXBodml6IH0pIHsKCQkJCXJldHVybiBHcmFwaHZpei5sb2FkKCkudGhlbigKCQkJCQlmdW5jdGlvbiAoZ3JhcGh2aXopIHsKCQkJCQkJcmV0dXJuIGdyYXBodml6LmxheW91dCgKCQkJCQkJCV9kb3RTb3VyY2UsCgkJCQkJCQlfb3V0cHV0Rm9ybWF0LAoJCQkJCQkJX2xheW91dEVuZ2luZSwKCQkJCQkJCXt9CgkJCQkJCSk7CgkJCQkJfQoJCQkJKQoJCQl9CgkJKTsKCQk+Cgl9",
  function (_dotSource, _outputFormat, _layoutEngine) {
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
  },
], [
  ["namedGraph"],
  ["self"],
  "eyA6c2VsZiB8CgkJc3lzdGVtLm5hbWVkR3JhcGhUYWJsZS5hdElmQWJzZW50KHNlbGYpIHsKCQkJc2VsZi5lcnJvcignbmFtZWRHcmFwaDogdW5rbm93biBncmFwaCcpCgkJfQoJfQ==",
  function (_self) {
    return _atIfAbsent_3(_namedGraphTable_1(_system), _self, function () {
      return _error_2(_self, "namedGraph: unknown graph");
    });
  },
]]);
_declareMethodList_3(["@RandomNumberGenerator"], "Graph", [[
  ["randomBernoulliGraph"],
  ["r", "n", "p"],
  "eyA6ciA6biA6cCB8CgkJbGV0IHYgPSBbMUwgLi4gbl07CgkJbGV0IGUgPSBbXTsKCQkxTC50b0RvKG4gLSAxTCkgeyA6aSB8CgkJCShpICsgMUwpLnRvRG8obikgeyA6aiB8CgkJCQkoci5uZXh0UmFuZG9tRmxvYXQgPCBwKS5pZlRydWUgewoJCQkJCWUuYWRkIShbaSwgal0pCgkJCQl9CgkJCX0KCQl9OwoJCUdyYXBoKHYsIGUpCgl9",
  function (_r, _n, _p) {
    let _v = _listRange_2(1n, _n);
    let _e = [];
    _toDo_3(1n, _hyphenMinus_2(_n, 1n), function (_i) {
      return _toDo_3(_plusSign_2(_i, 1n), _n, function (_j) {
        return _ifTrue_2(
          _lessThanSign_2(_nextRandomFloat_1(_r), _p),
          function () {
            return _addInPlace_2(_e, [_i, _j]);
          },
        );
      });
    });
    return _Graph_2(_v, _e);
  },
], [
  ["randomUniformGraph"],
  ["r", "n", "m"],
  "eyA6ciA6biA6bSB8CgkJbGV0IHYgPSBbMUwgLi4gbl07CgkJbGV0IGUgPSBbXTsKCQl7CgkJCWUuc2l6ZSA8IG0KCQl9LndoaWxlVHJ1ZSB7CgkJCWxldCBhID0gci5uZXh0UmFuZG9tSW50ZWdlcigxTCwgbik7CgkJCWxldCBiID0gci5uZXh0UmFuZG9tSW50ZWdlcigxTCwgbik7CgkJCWxldCBjID0gW2EsIGJdLnNvcnQ7CgkJCSgKCQkJCWEgIT0gYiAmIHsKCQkJCQllLmluY2x1ZGVzKGMpLm5vdAoJCQkJfQoJCQkpLmlmVHJ1ZSB7CgkJCQllLmFkZCEoYykKCQkJfQoJCX07CgkJR3JhcGgodiwgZSkKCX0=",
  function (_r, _n, _m) {
    let _v = _listRange_2(1n, _n);
    let _e = [];
    _whileTrue_2(function () {
      return _lessThanSign_2(_size_1(_e), _m);
    }, function () {
      let _a = _nextRandomInteger_3(_r, 1n, _n);
      let _b = _nextRandomInteger_3(_r, 1n, _n);
      let _c = _sort_1([_a, _b]);
      return _ifTrue_2(
        _ampersand_2(_exclamationMarkEqualsSign_2(_a, _b), function () {
          return _not_1(_includes_2(_e, _c));
        }),
        function () {
          return _addInPlace_2(_e, _c);
        },
      );
    });
    return _Graph_2(_v, _e);
  },
], [
  ["wattsStrogatzModel"],
  ["r", "n", "k", "beta"],
  "eyA6ciA6biA6ayA6YmV0YSB8CgkJbGV0IG0gPSBrIC8gMjsKCQlsZXQgdiA9IFsxTCAuLiBuXTsKCQlsZXQgZSA9IFtdOwoJCXYuZG8geyA6aSB8CgkJCTFMLnRvRG8obSkgeyA6aiB8CgkJCQlsZXQgeCA9IHIucmFuZG9tQm9vbGVhbihiZXRhLCBbXSkuaWYgewoJCQkJCWxldCB6ID0gbmlsOwoJCQkJCXsKCQkJCQkJei5pc05pbAoJCQkJCX0ud2hpbGVUcnVlIHsKCQkJCQkJbGV0IHkgPSByLm5leHRSYW5kb21JbnRlZ2VyKDFMLCBuKTsKCQkJCQkJeiA6PSBpIC0tLSB5OwoJCQkJCQkoCgkJCQkJCQl6LmlzU2VsZkxvb3AgfCB7CgkJCQkJCQkJZS5hbnlTYXRpc2Z5IHsgOmVhY2ggfAoJCQkJCQkJCQllYWNoLm1hdGNoZXNFZGdlKHopCgkJCQkJCQkJfQoJCQkJCQkJfQoJCQkJCQkpLmlmVHJ1ZSB7CgkJCQkJCQl6IDo9IG5pbAoJCQkJCQl9CgkJCQkJfTsKCQkJCQl6CgkJCQl9IHsKCQkJCQlpIC0tLSAoaSArIGopLm1vZChuLCAxTCkKCQkJCX07CgkJCQllLmFkZCEoeCkKCQkJfQoJCX07CgkJR3JhcGgodiwgZSkKCX0=",
  function (_r, _n, _k, _beta) {
    let _m = _solidus_2(_k, 2n);
    let _v = _listRange_2(1n, _n);
    let _e = [];
    _do_2(_v, function (_i) {
      return _toDo_3(1n, _m, function (_j) {
        let _x = _if_3(_randomBoolean_3(_r, _beta, []), function () {
          let _z = null;
          _whileTrue_2(function () {
            return _isNil_1(_z);
          }, function () {
            let _y = _nextRandomInteger_3(_r, 1n, _n);
            _z = _hyphenMinusHyphenMinusHyphenMinus_2(_i, _y);
            return _ifTrue_2(
              _verticalLine_2(_isSelfLoop_1(_z), function () {
                return _anySatisfy_2(_e, function (_each) {
                  return _matchesEdge_2(_each, _z);
                });
              }),
              function () {
                return _z = null;
              },
            );
          });
          return _z;
        }, function () {
          return _hyphenMinusHyphenMinusHyphenMinus_2(
            _i,
            _mod_3(_plusSign_2(_i, _j), _n, 1n),
          );
        });
        return _addInPlace_2(_e, _x);
      });
    });
    return _Graph_2(_v, _e);
  },
]]);
_declareMethodList_3(["System"], "Graph", [[
  ["namedGraphTable"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jYWNoZWQoJ05hbWVkR3JhcGhUYWJsZScpIHsKCQkJKAoJCQkJJ0NsZWJzY2hHcmFwaCc6IEdyYXBoKAoJCQkJCVsxIC4uIDE2XSwKCQkJCQlbCgkJCQkJCTEgMzsgMSA1OyAxIDc7IDEgMTA7IDEgMTM7IDIgNTsgMiA2OyAyIDg7IDIgMTA7IDIgMTQ7IDMgNDsgMyA2OyAzIDE0OyAzIDE1OwoJCQkJCQk0IDU7IDQgODsgNCA5OyA0IDE2OyA1IDExOyA1IDEyOyA2IDc7IDYgOTsgNiAxMjsgNyA4OyA3IDExOyA3IDE2OyA4IDEzOyA4IDE1OwoJCQkJCQk5IDEwOyA5IDExOyA5IDEzOyAxMCAxNTsgMTAgMTY7IDExIDE0OyAxMSAxNTsgMTIgMTM7IDEyIDE1OyAxMiAxNjsgMTMgMTQ7IDE0IDE2CgkJCQkJXQoJCQkJKSwKCQkJCSdDb3hldGVyR3JhcGgnOiBHcmFwaCgKCQkJCQlbMSAuLiA4NF0sCgkJCQkJWwoJCQkJCQkxIDI7IDEgMzsgMSA0OwoJCQkJCQkyIDM7IDIgNDA7CgkJCQkJCTMgNzA7CgkJCQkJCTQgNTsgNCA2OwoJCQkJCQk1IDY7IDUgNzsKCQkJCQkJNiAyMjsKCQkJCQkJNyA4OyA3IDk7CgkJCQkJCTggOTsgOCAxMDsKCQkJCQkJOSA4MjsKCQkJCQkJMTAgMTE7IDEwIDEyOwoJCQkJCQkxMSAxMjsgMTEgMTM7CgkJCQkJCTEyIDc5OwoJCQkJCQkxMyAxNDsgMTMgMTU7CgkJCQkJCTE0IDE1OyAxNCAxNjsKCQkJCQkJMTUgNzY7CgkJCQkJCTE2IDE3OyAxNiAxODsKCQkJCQkJMTcgMTg7IDE3IDE5OwoJCQkJCQkxOCA0OTsKCQkJCQkJMTkgMjA7IDE5IDIxOwoJCQkJCQkyMCAyMTsgMjAgMjM7CgkJCQkJCTIxIDczOwoJCQkJCQkyMiAyMzsgMjIgMjQ7CgkJCQkJCTIzIDI0OwoJCQkJCQkyNCAyNTsKCQkJCQkJMjUgMjY7IDI1IDI3OwoJCQkJCQkyNiAyNzsgMjYgMjg7CgkJCQkJCTI3IDY0OwoJCQkJCQkyOCAyOTsgMjggMzA7CgkJCQkJCTI5IDMwOyAyOSAzMTsKCQkJCQkJMzAgNDY7CgkJCQkJCTMxIDMyOyAzMSAzMzsKCQkJCQkJMzIgMzM7IDMyIDM0OwoJCQkJCQkzMyA4MzsKCQkJCQkJMzQgMzU7IDM0IDM2OwoJCQkJCQkzNSAzNjsgMzUgMzc7CgkJCQkJCTM2IDc3OwoJCQkJCQkzNyAzODsgMzcgMzk7CgkJCQkJCTM4IDM5OyAzOCA0MTsKCQkJCQkJMzkgNzQ7CgkJCQkJCTQwIDQxOyA0MCA0MjsKCQkJCQkJNDEgNDI7CgkJCQkJCTQyIDQzOwoJCQkJCQk0MyA0NDsgNDMgNDU7CgkJCQkJCTQ0IDQ1OyA0NCA0NzsKCQkJCQkJNDUgODA7CgkJCQkJCTQ2IDQ3OyA0NiA0ODsKCQkJCQkJNDcgNDg7IDQ4IDUwOwoJCQkJCQk0OSA1MDsgNDkgNTE7CgkJCQkJCTUwIDUxOwoJCQkJCQk1MSA1MjsKCQkJCQkJNTIgNTM7IDUyIDU0OwoJCQkJCQk1MyA1NDsgNTMgNTU7CgkJCQkJCTU0IDcxOwoJCQkJCQk1NSA1NjsgNTUgNTc7CgkJCQkJCTU2IDU3OyA1NiA1ODsKCQkJCQkJNTcgODQ7CgkJCQkJCTU4IDU5OyA1OCA2MDsKCQkJCQkJNTkgNjA7IDU5IDYxOwoJCQkJCQk2MCA3NTsKCQkJCQkJNjEgNjI7IDYxIDYzOwoJCQkJCQk2MiA2MzsgNjIgNjU7CgkJCQkJCTYzIDgxOwoJCQkJCQk2NCA2NTsgNjQgNjY7CgkJCQkJCTY1IDY2OwoJCQkJCQk2NiA2NzsKCQkJCQkJNjcgNjg7IDY3IDY5OwoJCQkJCQk2OCA2OTsgNjggNzI7CgkJCQkJCTY5IDc4OwoJCQkJCQk3MCA3MTsgNzAgNzI7CgkJCQkJCTcxIDcyOwoJCQkJCQk3MyA3NDsgNzMgNzU7CgkJCQkJCTc0IDc1OwoJCQkJCQk3NiA3NzsgNzYgNzg7CgkJCQkJCTc3IDc4OwoJCQkJCQk3OSA4MDsgNzkgODE7CgkJCQkJCTgwIDgxOwoJCQkJCQk4MiA4MzsgODIgODQ7CgkJCQkJCTgzIDg0CgkJCQkJXQoJCQkJKSwKCQkJCSdHb2xkbmVySGFyYXJ5R3JhcGgnOiBHcmFwaCgKCQkJCQlbMSAuLiAxMV0sCgkJCQkJWwoJCQkJCQkxIDI7IDEgMzsgMSA0OyAxIDU7IDEgNzsgMSA4OyAxIDEwOyAxIDExOwoJCQkJCQkyIDM7IDIgNDsgMiA2OyAyIDc7IDIgOTsgMiAxMDsgMiAxMTsgMyA0OyA0IDU7IDQgNjsgNCA3OwoJCQkJCQk1IDc7IDYgNzsgNyA4OyA3IDk7IDcgMTA7IDggMTA7IDkgMTA7IDEwIDExCgkJCQkJXQoJCQkJKSwKCQkJCSdEZXNhcmd1ZXNHcmFwaCc6IDEwLnBldGVyc2VuR3JhcGgoMyksCgkJCQknRHVyZXJHcmFwaCc6IDYucGV0ZXJzZW5HcmFwaCgyKSwKCQkJCSdIZWF3b29kR3JhcGgnOiBHcmFwaCgKCQkJCQlbMSAuLiAxNF0sCgkJCQkJWwoJCQkJCQkxIDI7IDEgNjsgMSAxNDsKCQkJCQkJMiAzOyAyIDExOwoJCQkJCQkzIDQ7IDMgODsKCQkJCQkJNCA1OyA0IDEzOwoJCQkJCQk1IDY7IDUgMTA7CgkJCQkJCTYgNzsgNyA4OyA3IDEyOwoJCQkJCQk4IDk7IDkgMTA7IDkgMTQ7CgkJCQkJCTEwIDExOwoJCQkJCQkxMSAxMjsKCQkJCQkJMTIgMTM7CgkJCQkJCTEzIDE0CgkJCQkJXQoJCQkJKSwKCQkJCSdIZXJzY2hlbEdyYXBoJzogR3JhcGgoCgkJCQkJWzEgLi4gMTFdLAoJCQkJCVsKCQkJCQkJMSAzOyAxIDQ7IDEgNTsgMSA2OyAyIDM7IDIgNDsgMiA3OyAyIDg7IDMgMTE7IDQgMTA7CgkJCQkJCTUgOTsgNSAxMDsgNiA5OyA2IDExOyA3IDk7IDcgMTA7IDggOTsgOCAxMQoJCQkJCV0KCQkJCSksCgkJCQknT3dlbnNHcmFwaCc6IEdyYXBoKAoJCQkJCVsxIC4uIDc2XSwKCQkJCQlbCgkJCQkJCTEgMTM7IDEgMTY7IDEgMzc7IDEgNDA7IDEgNTI7IDIgMTE7IDIgMjM7IDIgNDc7IDIgNzE7IDIgNzY7CgkJCQkJCTMgMTY7IDMgMjU7IDMgMzU7IDMgNjE7IDMgNjQ7IDQgNDA7IDQgNDk7IDQgNTI7IDQgNjQ7IDQgNzY7CgkJCQkJCTUgNjsgNSA3OyA1IDg7IDUgOTsgNSAxMDsgNiA3OyA2IDg7IDYgMTQ7IDYgMTU7CgkJCQkJCTcgOTsgNyAxMjsgNyAxNDsgOCAxMDsgOCAxMzsgOCAxNTsKCQkJCQkJOSAxMDsgOSAxMTsgOSAxMjsgMTAgMTE7IDEwIDEzOwoJCQkJCQkxMSAxMjsgMTEgMTM7IDEyIDE0OyAxMiAxNjsKCQkJCQkJMTMgMTU7IDE0IDE1OyAxNCAxNjsKCQkJCQkJMTUgMTY7CgkJCQkJCTE3IDE4OyAxNyAxOTsgMTcgMjA7IDE3IDIxOyAxNyAyMjsgMTggMTk7IDE4IDIwOyAxOCAyNjsgMTggMjc7CgkJCQkJCTE5IDIxOyAxOSAyNDsgMTkgMjY7IDIwIDIyOyAyMCAyNTsgMjAgMjc7CgkJCQkJCTIxIDIyOyAyMSAyMzsgMjEgMjQ7IDIyIDIzOyAyMiAyNTsKCQkJCQkJMjMgMjQ7IDIzIDI1OyAyNCAyNjsgMjQgMjg7IDI1IDI3OyAyNiAyNzsgMjYgMjg7CgkJCQkJCTI3IDI4OyAyOCA1OTsgMjggNzM7CgkJCQkJCTI5IDMwOyAyOSAzMTsgMjkgMzI7IDI5IDMzOyAyOSAzNDsgMzAgMzE7IDMwIDMyOyAzMCAzODsgMzAgMzk7CgkJCQkJCTMxIDMzOyAzMSAzNjsgMzEgMzg7IDMyIDM0OyAzMiAzNzsgMzIgMzk7CgkJCQkJCTMzIDM0OyAzMyAzNTsgMzMgMzY7IDM0IDM1OyAzNCAzNzsKCQkJCQkJMzUgMzY7IDM1IDM3OyAzNiAzODsgMzYgNDA7CgkJCQkJCTM3IDM5OyAzOCAzOTsgMzggNDA7CgkJCQkJCTM5IDQwOyA0MSA0MjsgNDEgNDM7IDQxIDQ0OyA0MSA0NTsgNDEgNDY7IDQyIDQzOyA0MiA0NDsgNDIgNTA7IDQyIDUxOwoJCQkJCQk0MyA0NTsgNDMgNDg7IDQzIDUwOyA0NCA0NjsgNDQgNDk7IDQ0IDUxOwoJCQkJCQk0NSA0NjsgNDUgNDc7IDQ1IDQ4OyA0NiA0NzsgNDYgNDk7CgkJCQkJCTQ3IDQ4OyA0NyA0OTsgNDggNTA7IDQ4IDUyOyA0OSA1MTsgNTAgNTE7IDUwIDUyOwoJCQkJCQk1MSA1MjsgNTMgNTQ7IDUzIDU1OyA1MyA1NjsgNTMgNTc7IDUzIDU4OyA1NCA1NTsgNTQgNTY7IDU0IDYyOyA1NCA2MzsKCQkJCQkJNTUgNTc7IDU1IDYwOyA1NSA2MjsgNTYgNTg7IDU2IDYxOyA1NiA2MzsKCQkJCQkJNTcgNTg7IDU3IDU5OyA1NyA2MDsgNTggNTk7IDU4IDYxOyA1OSA2MDsgNTkgNjE7IDYwIDYyOyA2MCA2NDsKCQkJCQkJNjEgNjM7IDYyIDYzOyA2MiA2NDsgNjMgNjQ7CgkJCQkJCTY1IDY2OyA2NSA2NzsgNjUgNjg7IDY1IDY5OyA2NSA3MDsgNjYgNjc7IDY2IDY4OyA2NiA3NDsgNjYgNzU7CgkJCQkJCTY3IDY5OyA2NyA3MjsgNjcgNzQ7IDY4IDcwOyA2OCA3MzsgNjggNzU7CgkJCQkJCTY5IDcwOyA2OSA3MTsgNjkgNzI7IDcwIDcxOyA3MCA3MzsgNzEgNzI7IDcxIDczOyA3MiA3NDsgNzIgNzY7CgkJCQkJCTczIDc1OyA3NCA3NTsgNzQgNzY7IDc1IDc2CgkJCQkJXQoJCQkJKSwKCQkJCSdQZXRlcnNlbkdyYXBoJzogcGV0ZXJzZW5HcmFwaCg1LCAyKSwKCQkJCSdTaHJpa2hhbmRlR3JhcGgnOiBHcmFwaCgKCQkJCQlbMSAuLiAxNl0sCgkJCQkJWwoJCQkJCQkxIDI7IDEgMzsgMSA0OyAxIDU7IDEgNjsgMSA3OwoJCQkJCQkyIDM7IDIgNzsgMiA4OyAyIDk7IDIgMTA7CgkJCQkJCTMgNDsgMyA4OyAzIDExOyAzIDEyOwoJCQkJCQk0IDY7IDQgMTE7IDQgMTM7IDQgMTQ7CgkJCQkJCTUgNjsgNSA3OyA1IDEyOyA1IDE1OyA1IDE2OwoJCQkJCQk2IDk7IDYgMTM7IDYgMTU7CgkJCQkJCTcgMTA7IDcgMTQ7IDcgMTY7CgkJCQkJCTggOTsgOCAxMjsgOCAxMzsgOCAxNjsKCQkJCQkJOSAxMDsgOSAxMzsgOSAxNTsKCQkJCQkJMTAgMTE7IDEwIDE0OyAxMCAxNTsKCQkJCQkJMTEgMTI7IDExIDE0OyAxMSAxNTsKCQkJCQkJMTIgMTU7IDEyIDE2OwoJCQkJCQkxMyAxNDsgMTMgMTY7CgkJCQkJCTE0IDE2CgkJCQkJXQoJCQkJKSwKCQkJCSdUaWV0emVHcmFwaCc6IEdyYXBoKAoJCQkJCVsxIC4uIDEyXSwKCQkJCQlbCgkJCQkJCTEgMjsgMSA5OyAxIDEwOyAyIDM7IDIgNjsgMyA0OyAzIDg7IDQgNTsgNCAxMTsgNSA2OyA1IDk7CgkJCQkJCTYgNzsgNyA4OyA3IDEyOyA4IDk7IDEwIDExOyAxMCAxMjsgMTEgMTIKCQkJCQldCgkJCQkpLAoJCQkJJ1R1dHRlR3JhcGgnOiBHcmFwaCgKCQkJCQlbMSAuLiA0Nl0sCgkJCQkJWwoJCQkJCQkxIDExOyAxIDEyOyAxIDEzOyAyIDM7IDIgODsgMiAyMDsgMyA0OyAzIDQyOyA0IDU7IDQgMjg7CgkJCQkJCTUgNjsgNSAzNDsgNiA3OyA2IDQ2OyA3IDEwOyA3IDMwOyA4IDk7IDggMjI7CgkJCQkJCTkgMTA7IDkgMjM7IDEwIDI1OyAxMSAxNDsgMTEgMTU7IDEyIDI3OyAxMiAyOTsKCQkJCQkJMTMgMzE7IDEzIDMyOyAxNCAxNjsgMTQgMjI7IDE1IDE2OyAxNSAxOTsgMTYgMTc7CgkJCQkJCTE3IDE4OyAxNyAyMTsgMTggMTk7IDE4IDI0OyAxOSAyNTsgMjAgMjY7IDIwIDQxOwoJCQkJCQkyMSAyMjsgMjEgMjM7IDIzIDI0OyAyNCAyNTsKCQkJCQkJMjYgMjc7IDI2IDM5OyAyNyAzNTsgMjggMjk7IDI4IDQwOwoJCQkJCQkyOSAzNTsgMzAgMzE7IDMwIDQ1OyAzMSAzNjsgMzIgMzM7IDMyIDM2OwoJCQkJCQkzMyAzNDsgMzMgNDM7IDM0IDQ0OyAzNSAzNzsgMzYgMzg7CgkJCQkJCTM3IDM5OyAzNyA0MDsgMzggNDM7IDM4IDQ1OyAzOSA0MTsgNDAgNDI7CgkJCQkJCTQxIDQyOyA0MyA0NDsgNDQgNDY7CgkJCQkJCTQ1IDQ2CgkJCQkJXQoJCQkJKSwKCQkJCSdUdXR0ZVRocmVlRWlnaHRDYWdlR3JhcGgnOiBHcmFwaCgKCQkJCQlbMSAuLiAzMF0sCgkJCQkJWwoJCQkJCQkxIDI7IDEgMTQ7IDEgMzA7CgkJCQkJCTIgMzsgMiAxOTsKCQkJCQkJMyA0OyAzIDI0OwoJCQkJCQk0IDU7IDQgMTE7CgkJCQkJCTUgNjsgNSAyODsKCQkJCQkJNiA3OyA2IDE1OwoJCQkJCQk3IDg7IDcgMjA7CgkJCQkJCTggOTsgOCAyNTsKCQkJCQkJOSAxMDsgOSAzMDsKCQkJCQkJMTAgMTE7IDEwIDE3OwoJCQkJCQkxMSAxMjsKCQkJCQkJMTIgMTM7IDEyIDIxOwoJCQkJCQkxMyAxNDsgMTMgMjY7CgkJCQkJCTE0IDE1OwoJCQkJCQkxNSAxNjsKCQkJCQkJMTYgMTc7IDE2IDIzOwoJCQkJCQkxNyAxODsKCQkJCQkJMTggMTk7IDE4IDI3OwoJCQkJCQkxOSAyMDsKCQkJCQkJMjAgMjE7CgkJCQkJCTIxIDIyOwoJCQkJCQkyMiAyMzsgMjIgMjk7CgkJCQkJCTIzIDI0OwoJCQkJCQkyNCAyNTsKCQkJCQkJMjUgMjY7CgkJCQkJCTI2IDI3OwoJCQkJCQkyNyAyODsKCQkJCQkJMjggMjk7CgkJCQkJCTI5IDMwCgkJCQkJXQoJCQkJKQoJCQkpCgkJfQoJfQ==",
  function (_self) {
    return _cached_3(_self, "NamedGraphTable", function () {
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
    });
  },
], [
  ["sageSmallGraphCatalogue"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5yZXF1aXJlTGlicmFyeUl0ZW0oCgkJCSdTYWdlU21hbGxHcmFwaENhdGFsb2d1ZScKCQkpCgl9",
  function (_self) {
    return _requireLibraryItem_2(_self, "SageSmallGraphCatalogue");
  },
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
      ["parser", function (_libraryItem) {
        return _collect_2(_libraryItem, function (_each) {
          return _Graph_2(
            _plusSign_2(_L_1(_at_2(_each, "vertexList")), 1n),
            _plusSign_2(_L_1(_at_2(_each, "edgeList")), 1n),
          );
        });
      }],
    ]),
  ),
);
