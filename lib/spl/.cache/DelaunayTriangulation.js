_declareType_6(
  "DelaunayTriangulation",
  false,
  "DelaunayTriangulation",
  ["@Object"],
  ["vertexCoordinates", "triangulation"],
  "List",
);
_declareMethodList_3(["DelaunayTriangulation"], "DelaunayTriangulation", [[
  ["LineDrawing"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHYgPSBzZWxmLnZlcnRleENvb3JkaW5hdGVzOwoJCUxpbmVEcmF3aW5nWwoJCQlQb2ludFNldCh2KSwKCQkJc2VsZi5lZGdlTGlzdC5jb2xsZWN0IHsgOmVhY2ggfAoJCQkJTGluZSh2LmF0QWxsKGVhY2gpKQoJCQl9CgkJXQoJfQ==",
  function (_self) {
    let _v = _vertexCoordinates_1(_self);
    return _LineDrawing_1([
      _PointSet_1(_v),
      _collect_2(_edgeList_1(_self), function (_each) {
        return _Line_1(_atAll_2(_v, _each));
      }),
    ]);
  },
], [
  ["convexHull"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi52ZXJ0ZXhDb29yZGluYXRlcy5hdEFsbCgKCQkJc2VsZi5jb252ZXhIdWxsSW5kaWNlcwoJCSkKCX0=",
  function (_self) {
    return _atAll_2(_vertexCoordinates_1(_self), _convexHullIndices_1(_self));
  },
], [
  ["convexHullIndices"],
  ["self"],
  "eyA6c2VsZiB8CgkJSW50ZWdlcihzZWxmLnVuY2hlY2tlZENvbnZleEh1bGxJbmRpY2VzKSArIDFMCgl9",
  function (_self) {
    return _plusSign_2(_Integer_1(_uncheckedConvexHullIndices_1(_self)), 1n);
  },
], [
  ["edgeCount"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGhhbGZFZGdlcyA9IHNlbGYuaGFsZkVkZ2VzOwoJCWxldCBib3VuZGFyeUVkZ2VDb3VudCA9IGhhbGZFZGdlcy5vY2N1cnJlbmNlc09mKDBMKTsKCQlsZXQgaW50ZXJpb3JFZGdlQ291bnQgPSAoaGFsZkVkZ2VzLnNpemUgLSBib3VuZGFyeUVkZ2VDb3VudCkgLy8gMkw7CgkJYm91bmRhcnlFZGdlQ291bnQgKyBpbnRlcmlvckVkZ2VDb3VudAoJfQ==",
  function (_self) {
    let _halfEdges = _halfEdges_1(_self);
    let _boundaryEdgeCount = _occurrencesOf_2(_halfEdges, 0n);
    let _interiorEdgeCount = _solidusSolidus_2(
      _hyphenMinus_2(_size_1(_halfEdges), _boundaryEdgeCount),
      2n,
    );
    return _plusSign_2(_boundaryEdgeCount, _interiorEdgeCount);
  },
], [
  ["edgeList"],
  ["self"],
  "eyA6c2VsZiB8CgkJSW50ZWdlcihzZWxmLnVuY2hlY2tlZEVkZ2VMaXN0KSArIDFMCgl9",
  function (_self) {
    return _plusSign_2(_Integer_1(_uncheckedEdgeList_1(_self)), 1n);
  },
], [
  ["faceCount"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToJLyogKERlbGF1bmF5VHJpYW5ndWxhdGlvbikgLT4gSW50ZWdlciAqLwoJCWNvbnN0IGQgPSBfc2VsZi50cmlhbmd1bGF0aW9uOwoJCXJldHVybiBCaWdJbnQoZC50cmlhbmdsZXMubGVuZ3RoIC8gMy4wKTsKCQk+Cgl9",
  function (_self) {
    const d = _self.triangulation;
    return BigInt(d.triangles.length / 3.0);
  },
], [
  ["faceIndices"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGluZGljZXNWZWN0b3IgPSBzZWxmLnVuY2hlY2tlZEZhY2VJbmRpY2VzLkw7CgkJbGV0IGFuc3dlciA9IFtdOwoJCWxldCBpbmRleCA9IDBMOwoJCShpbmRpY2VzVmVjdG9yLnNpemUgLy8gM0wpLnRpbWVzUmVwZWF0IHsKCQkJYW5zd2VyLmFkZCEoaW5kaWNlc1ZlY3Rvci5hdEFsbChpbmRleCArIFsxTCwgMkwsIDNMXSkgKyAxTCk7CgkJCWluZGV4IDo9IGluZGV4ICsgM0wKCQl9OwoJCWFuc3dlcgoJfQ==",
  function (_self) {
    let _indicesVector = _L_1(_uncheckedFaceIndices_1(_self));
    let _answer = [];
    let _index = 0n;
    _timesRepeat_2(_solidusSolidus_2(_size_1(_indicesVector), 3n), function () {
      _addInPlace_2(
        _answer,
        _plusSign_2(
          _atAll_2(_indicesVector, _plusSign_2(_index, [1n, 2n, 3n])),
          1n,
        ),
      );
      return _index = _plusSign_2(_index, 3n);
    });
    return _answer;
  },
], [
  ["graph"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGFuc3dlciA9IEdyYXBoKHNlbGYudmVydGV4TGlzdCwgc2VsZi5lZGdlTGlzdCk7CgkJYW5zd2VyLnZlcnRleENvb3JkaW5hdGVzIDo9IHNlbGYudmVydGV4Q29vcmRpbmF0ZXM7CgkJYW5zd2VyCgl9",
  function (_self) {
    let _answer = _Graph_2(_vertexList_1(_self), _edgeList_1(_self));
    _vertexCoordinatesMutateInPlace_2(_answer, _vertexCoordinates_1(_self));
    return _answer;
  },
], [
  ["halfEdges"],
  ["self"],
  "eyA6c2VsZiB8CgkJSW50ZWdlcihzZWxmLnVuY2hlY2tlZEhhbGZFZGdlcykgKyAxTAoJfQ==",
  function (_self) {
    return _plusSign_2(_Integer_1(_uncheckedHalfEdges_1(_self)), 1n);
  },
], [
  ["polygonMesh"],
  ["self"],
  "eyA6c2VsZiB8CgkJUG9seWdvbk1lc2goCgkJCXNlbGYudmVydGV4Q29vcmRpbmF0ZXMsCgkJCXNlbGYuZmFjZUluZGljZXMKCQkpCgl9",
  function (_self) {
    return _PolygonMesh_2(_vertexCoordinates_1(_self), _faceIndices_1(_self));
  },
], [
  ["uncheckedConvexHullIndices"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToJLyogKERlbGF1bmF5VHJpYW5ndWxhdGlvbikgLT4gRmxvYXRbXSAqLwoJCWNvbnN0IGQgPSBfc2VsZi50cmlhbmd1bGF0aW9uOwoJCXJldHVybiBBcnJheS5mcm9tKGQuaHVsbCk7CgkJPgoJfQ==",
  function (_self) {
    const d = _self.triangulation;
    return Array.from(d.hull);
  },
], [
  ["uncheckedCoordinates"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToJLyogKERlbGF1bmF5VHJpYW5ndWxhdGlvbikgLT4gRmxvYXRbXSAqLwoJCWNvbnN0IGQgPSBfc2VsZi50cmlhbmd1bGF0aW9uOwoJCXJldHVybiBkLmNvb3JkczsKCQk+Cgl9",
  function (_self) {
    const d = _self.triangulation;
    return d.coords;
  },
], [
  ["uncheckedEdgeList"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToJLyogKERlbGF1bmF5VHJpYW5ndWxhdGlvbikgLT4gRmxvYXRbXVtdICovCgkJY29uc3QgZCA9IF9zZWxmLnRyaWFuZ3VsYXRpb247CgkJY29uc3QgciA9IFtdOwoJCWZvciAobGV0IGUgPSAwLjA7IGUgPCBkLnRyaWFuZ2xlcy5sZW5ndGg7IGUrKykgewoJCQlpZiAoZSA+IGQuaGFsZmVkZ2VzW2VdKSB7CgkJCQljb25zdCBwID0gZC50cmlhbmdsZXNbZV07CgkJCQljb25zdCBxID0gZC50cmlhbmdsZXNbKGUgJSAzLjAgPT09IDIuMCkgPyBlIC0gMi4wIDogZSArIDEuMF07CgkJCQlyLnB1c2goW3AsIHFdKTsKCQkJfTsKCQl9OwoJCXJldHVybiByOwoJCT4KCX0=",
  function (_self) {
    const d = _self.triangulation;
    const r = [];
    for (let e = 0.0; e < d.triangles.length; e++) {
      if (e > d.halfedges[e]) {
        const p = d.triangles[e];
        const q = d.triangles[(e % 3.0 === 2.0) ? e - 2.0 : e + 1.0];
        r.push([p, q]);
      }
    }
    return r;
  },
], [
  ["uncheckedFaceIndices"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToJLyogKERlbGF1bmF5VHJpYW5ndWxhdGlvbikgLT4gRmxvYXRbXSAqLwoJCWNvbnN0IGQgPSBfc2VsZi50cmlhbmd1bGF0aW9uOwoJCXJldHVybiBBcnJheS5mcm9tKGQudHJpYW5nbGVzKTsKCQk+Cgl9",
  function (_self) {
    const d = _self.triangulation;
    return Array.from(d.triangles);
  },
], [
  ["uncheckedHalfEdges"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToJLyogKERlbGF1bmF5VHJpYW5ndWxhdGlvbikgLT4gRmxvYXRbXSAqLwoJCWNvbnN0IGQgPSBfc2VsZi50cmlhbmd1bGF0aW9uOwoJCXJldHVybiBBcnJheS5mcm9tKGQuaGFsZmVkZ2VzKTsKCQk+Cgl9",
  function (_self) {
    const d = _self.triangulation;
    return Array.from(d.halfedges);
  },
], [
  ["uncheckedVoronoiEdgeList"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToJLyogKERlbGF1bmF5VHJpYW5ndWxhdGlvbikgLT4gRmxvYXRbXVtdICovCgkJY29uc3QgZCA9IF9zZWxmLnRyaWFuZ3VsYXRpb247CgkJY29uc3QgciA9IFtdOwoJCWZvciAobGV0IGUgPSAwOyBlIDwgZC50cmlhbmdsZXMubGVuZ3RoOyBlKyspIHsKCQkJaWYgKGUgPCBkLmhhbGZlZGdlc1tlXSkgewoJCQkJY29uc3QgcCA9IE1hdGguZmxvb3IoZSAvIDMpOzsKCQkJCWNvbnN0IHEgPSBNYXRoLmZsb29yKGQuaGFsZmVkZ2VzW2VdIC8gMyk7CgkJCQlyLnB1c2goW3AsIHFdKTsKCQkJfQoJCX07CgkJcmV0dXJuIHI7CgkJPgoJfQ==",
  function (_self) {
    const d = _self.triangulation;
    const r = [];
    for (let e = 0; e < d.triangles.length; e++) {
      if (e < d.halfedges[e]) {
        const p = Math.floor(e / 3);
        const q = Math.floor(d.halfedges[e] / 3);
        r.push([p, q]);
      }
    }
    return r;
  },
], [
  ["vertexCount"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi52ZXJ0ZXhDb29yZGluYXRlcy5zaXplCgl9",
  function (_self) {
    return _size_1(_vertexCoordinates_1(_self));
  },
], [
  ["vertexList"],
  ["self"],
  "eyA6c2VsZiB8CgkJWzFMIC4uIHNlbGYudmVydGV4Q291bnRdCgl9",
  function (_self) {
    return _listRange_2(1n, _vertexCount_1(_self));
  },
], [
  ["voronoiEdgeList"],
  ["self"],
  "eyA6c2VsZiB8CgkJSW50ZWdlcihzZWxmLnVuY2hlY2tlZFZvcm9ub2lFZGdlTGlzdCkgKyAxTAoJfQ==",
  function (_self) {
    return _plusSign_2(_Integer_1(_uncheckedVoronoiEdgeList_1(_self)), 1n);
  },
], [
  ["voronoiExteriorCellRays"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGFuc3dlciA9IFtzZWxmLnZlcnRleENvdW50LCAyXS56ZXJvZXM7CgkJbGV0IGh1bGwgPSBzZWxmLmNvbnZleEh1bGxJbmRpY2VzOwoJCWxldCBjb29yZCA9IHNlbGYudW5jaGVja2VkQ29vcmRpbmF0ZXM7CgkJbGV0IGggPSBodWxsLmxhc3Q7CgkJbGV0IHAxID0gaDsKCQlsZXQgeDEgPSBjb29yZFsyICogaCArIDFdOwoJCWxldCB5MSA9IGNvb3JkWzIgKiBoICsgMl07CgkJMS50b0RvKGh1bGwuc2l6ZSkgeyA6aSB8CgkJCWggOj0gaHVsbFtpXTsKCQkJbGV0IHAwID0gcDE7CgkJCWxldCB4MCA9IHgxOwoJCQlsZXQgeTAgPSB5MTsKCQkJcDEgOj0gaDsKCQkJeDEgOj0gY29vcmRbMiAqIGggKyAxXTsKCQkJeTEgOj0gY29vcmRbMiAqIGggKyAyXTsKCQkJbGV0IHggPSB4MSAtIHgwOwoJCQlsZXQgeSA9IHkwIC0geTE7CgkJCWFuc3dlcltwMCArIDFdIDo9IGFuc3dlcltwMV0gOj0gW3ksIHhdCgkJfTsKCQlhbnN3ZXIKCX0=",
  function (_self) {
    let _answer = _zeroes_1([_vertexCount_1(_self), 2n]);
    let _hull = _convexHullIndices_1(_self);
    let _coord = _uncheckedCoordinates_1(_self);
    let _h = _last_1(_hull);
    let _p1 = _h;
    let _x1 = _at_2(_coord, _plusSign_2(_asterisk_2(2n, _h), 1n));
    let _y1 = _at_2(_coord, _plusSign_2(_asterisk_2(2n, _h), 2n));
    _toDo_3(1n, _size_1(_hull), function (_i) {
      _h = _at_2(_hull, _i);
      let _p0 = _p1;
      let _x0 = _x1;
      let _y0 = _y1;
      _p1 = _h;
      _x1 = _at_2(_coord, _plusSign_2(_asterisk_2(2n, _h), 1n));
      _y1 = _at_2(_coord, _plusSign_2(_asterisk_2(2n, _h), 2n));
      let _x = _hyphenMinus_2(_x1, _x0);
      let _y = _hyphenMinus_2(_y0, _y1);
      return _putInPlace_3(
        _answer,
        _plusSign_2(_p0, 1n),
        _putInPlace_3(_answer, _p1, [_y, _x]),
      );
    });
    return _answer;
  },
], [
  ["voronoiVertexCoordinates"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHZlcnRpY2VzID0gc2VsZi52ZXJ0ZXhDb29yZGluYXRlczsKCQlzZWxmLmZhY2VJbmRpY2VzLmNvbGxlY3QgeyA6ZWFjaCB8CgkJCXZlcnRpY2VzLmF0QWxsKGVhY2gpLlRyaWFuZ2xlLmNpcmN1bWNlbnRlcgoJCX0KCX0=",
  function (_self) {
    let _vertices = _vertexCoordinates_1(_self);
    return _collect_2(_faceIndices_1(_self), function (_each) {
      return _circumcenter_1(_Triangle_1(_atAll_2(_vertices, _each)));
    });
  },
]]);
_declareMethodList_3(["List"], "DelaunayTriangulation", [[
  ["DelaunayTriangulation"],
  ["self"],
  "eyA6c2VsZiBGbG9hdE1hdHJpeCB8CgkJbGV0IFttLCBuXSA9IHNlbGYuc2hhcGU7CgkJKG4gPSAyKS5pZiB7CgkJCWxldCBjb29yZGluYXRlVmVjdG9yID0gRmxvYXQ2NEFycmF5KHNlbGYuc2l6ZSAqIDIsIDApOwoJCQlsZXQgaW5kZXggPSAxOwoJCQlzZWxmLmRvIHsgOmVhY2ggfAoJCQkJbGV0IFt4LCB5XSA9IGVhY2g7CgkJCQljb29yZGluYXRlVmVjdG9yW2luZGV4XSA6PSB4OwoJCQkJY29vcmRpbmF0ZVZlY3RvcltpbmRleCArIDFdIDo9IHk7CgkJCQlpbmRleCA6PSBpbmRleCArIDIKCQkJfTsKCQkJdW5jaGVja2VkRGVsYXVuYXlUcmlhbmd1bGF0aW9uKAoJCQkJc2VsZiwKCQkJCXByaW1pdGl2ZURlbGF1bmF5VHJpYW5ndWxhdGlvbihjb29yZGluYXRlVmVjdG9yKQoJCQkpCgkJfSB7CgkJCXNlbGYuZXJyb3IoJ0RlbGF1bmF5VHJpYW5ndWxhdGlvbjogbm90IHR3byBjb2x1bW4gbWF0cml4JykKCQl9Cgl9",
  function (_self) {
    _self = _FloatMatrix_1(_self);
    let __SplVar1 = _assertIsOfSize_2(_shape_1(_self), 2n);
    let _m = _at_2(__SplVar1, 1n);
    let _n = _at_2(__SplVar1, 2n);
    return _if_3(_equalsSign_2(_n, 2n), function () {
      let _coordinateVector = _Float64Array_2(
        _asterisk_2(_size_1(_self), 2n),
        0n,
      );
      let _index = 1n;
      _do_2(_self, function (_each) {
        let __SplVar2 = _assertIsOfSize_2(_each, 2n);
        let _x = _at_2(__SplVar2, 1n);
        let _y = _at_2(__SplVar2, 2n);
        _putInPlace_3(_coordinateVector, _index, _x);
        _putInPlace_3(_coordinateVector, _plusSign_2(_index, 1n), _y);
        return _index = _plusSign_2(_index, 2n);
      });
      return _uncheckedDelaunayTriangulation_2(
        _self,
        _primitiveDelaunayTriangulation_1(_coordinateVector),
      );
    }, function () {
      return _error_2(_self, "DelaunayTriangulation: not two column matrix");
    });
  },
], [
  ["convexHull"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5hdEFsbCgKCQkJc2VsZi5jb252ZXhIdWxsSW5kaWNlcwoJCSkKCX0=",
  function (_self) {
    return _atAll_2(_self, _convexHullIndices_1(_self));
  },
], [
  ["convexHullIndices"],
  ["self"],
  "eyA6c2VsZiB8CgkJRGVsYXVuYXlUcmlhbmd1bGF0aW9uKHNlbGYpCgkJLmNvbnZleEh1bGxJbmRpY2VzCgl9",
  function (_self) {
    return _convexHullIndices_1(_DelaunayTriangulation_1(_self));
  },
], [
  ["delaunayMesh"],
  ["self"],
  "eyA6c2VsZiB8CgkJRGVsYXVuYXlUcmlhbmd1bGF0aW9uKHNlbGYpCgkJLnBvbHlnb25NZXNoCgl9",
  function (_self) {
    return _polygonMesh_1(_DelaunayTriangulation_1(_self));
  },
]]);
_declareMethodList_3(["Float64Array"], "DelaunayTriangulation", [[
  ["primitiveDelaunayTriangulation"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQljb25zdCBwMSA9IF9zZWxmOwoJCXJldHVybiBuZXcgc2wuRGVsYXVuYXRvcihwMSk7CgkJPgoJfQ==",
  function (_self) {
    const p1 = _self;
    return new sl.Delaunator(p1);
  },
]]);
