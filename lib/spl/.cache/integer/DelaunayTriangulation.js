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
  "eyA6c2VsZiB8CgkJbGV0IHYgPSBzZWxmLnZlcnRleENvb3JkaW5hdGVzOwoJCVsKCQkJdi5Qb2ludENsb3VkLAoJCQlzZWxmLmVkZ2VMaXN0LmNvbGxlY3QgeyA6ZWFjaCB8CgkJCQl2LmF0QWxsKGVhY2gpLkxpbmUKCQkJfQoJCV0uTGluZURyYXdpbmcKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _v = _vertexCoordinates_1(_self);
    return _LineDrawing_1([
      _PointCloud_1(_v),
      _collect_2(
        _edgeList_1(_self),
        sl.annotateFunction(function (_each) {
          /* Statements */
          return _Line_1(_atAll_2(_v, _each));
        }, ["each"]),
      ),
    ]);
  }, ["self"]),
], [
  ["convexHull"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi52ZXJ0ZXhDb29yZGluYXRlcy5hdEFsbChzZWxmLmNvbnZleEh1bGxJbmRpY2VzKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _atAll_2(_vertexCoordinates_1(_self), _convexHullIndices_1(_self));
  }, ["self"]),
], [
  ["convexHullIndices"],
  ["self"],
  "eyA6c2VsZiB8CgkJSW50ZWdlcihzZWxmLnVuY2hlY2tlZENvbnZleEh1bGxJbmRpY2VzKSArIDFMCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _plusSign_2(_Integer_1(_uncheckedConvexHullIndices_1(_self)), 1n);
  }, ["self"]),
], [
  ["edgeCount"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGhhbGZFZGdlcyA9IHNlbGYuaGFsZkVkZ2VzOwoJCWxldCBib3VuZGFyeUVkZ2VDb3VudCA9IGhhbGZFZGdlcy5vY2N1cnJlbmNlc09mKDBMKTsKCQlsZXQgaW50ZXJpb3JFZGdlQ291bnQgPSAoaGFsZkVkZ2VzLnNpemUgLSBib3VuZGFyeUVkZ2VDb3VudCkgLy8gMkw7CgkJYm91bmRhcnlFZGdlQ291bnQgKyBpbnRlcmlvckVkZ2VDb3VudAoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _halfEdges = _halfEdges_1(_self);
    let _boundaryEdgeCount = _occurrencesOf_2(_halfEdges, 0n);
    let _interiorEdgeCount = _solidusSolidus_2(
      _hyphenMinus_2(_size_1(_halfEdges), _boundaryEdgeCount),
      2n,
    );
    return _plusSign_2(_boundaryEdgeCount, _interiorEdgeCount);
  }, ["self"]),
], [
  ["edgeList"],
  ["self"],
  "eyA6c2VsZiB8CgkJSW50ZWdlcihzZWxmLnVuY2hlY2tlZEVkZ2VMaXN0KSArIDFMCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _plusSign_2(_Integer_1(_uncheckedEdgeList_1(_self)), 1n);
  }, ["self"]),
], [
  ["faceCount"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gc2wudG9JbnRlZ2VyKF9zZWxmLnRyaWFuZ3VsYXRpb24udHJpYW5nbGVzLmxlbmd0aCAvIDMuMCk7CgkJPgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return sl.toInteger(_self.triangulation.triangles.length / 3.0);
  }, ["self"]),
], [
  ["faceIndices"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGluZGljZXNWZWN0b3IgPSBzZWxmLnVuY2hlY2tlZEZhY2VJbmRpY2VzLkw7CgkJbGV0IGFuc3dlciA9IFtdOwoJCWxldCBpbmRleCA9IDBMOwoJCShpbmRpY2VzVmVjdG9yLnNpemUgLy8gM0wpLnRpbWVzUmVwZWF0IHsKCQkJYW5zd2VyLmFkZCEoaW5kaWNlc1ZlY3Rvci5hdEFsbChpbmRleCArIFsxTCwgMkwsIDNMXSkgKyAxTCk7CgkJCWluZGV4IDo9IGluZGV4ICsgM0wKCQl9OwoJCWFuc3dlcgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _indicesVector = _L_1(_uncheckedFaceIndices_1(_self));
    let _answer = [];
    let _index = 0n;
    _timesRepeat_2(
      _solidusSolidus_2(_size_1(_indicesVector), 3n),
      sl.annotateFunction(function () {
        /* Statements */
        _addInPlace_2(
          _answer,
          _plusSign_2(
            _atAll_2(_indicesVector, _plusSign_2(_index, [1n, 2n, 3n])),
            1n,
          ),
        );
        return _index = _plusSign_2(_index, 3n);
      }, []),
    );
    return _answer;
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
  ["halfEdges"],
  ["self"],
  "eyA6c2VsZiB8CgkJSW50ZWdlcihzZWxmLnVuY2hlY2tlZEhhbGZFZGdlcykgKyAxTAoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _plusSign_2(_Integer_1(_uncheckedHalfEdges_1(_self)), 1n);
  }, ["self"]),
], [
  ["polygonMesh"],
  ["self"],
  "eyA6c2VsZiB8CgkJUG9seWdvbk1lc2goCgkJCXNlbGYudmVydGV4Q29vcmRpbmF0ZXMsCgkJCXNlbGYuZmFjZUluZGljZXMKCQkpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _PolygonMesh_2(_vertexCoordinates_1(_self), _faceIndices_1(_self));
  }, ["self"]),
], [
  ["uncheckedConvexHullIndices"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gQXJyYXkuZnJvbShfc2VsZi50cmlhbmd1bGF0aW9uLmh1bGwpOwoJCT4KCX0=",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return Array.from(_self.triangulation.hull);
  }, ["self"]),
], [
  ["uncheckedCoordinates"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYudHJpYW5ndWxhdGlvbi5jb29yZHM7CgkJPgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.triangulation.coords;
  }, ["self"]),
], [
  ["uncheckedEdgeList"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQljb25zdCBkZWxhdW55ID0gX3NlbGYudHJpYW5ndWxhdGlvbjsKCQljb25zdCBhbnN3ZXIgPSBbXTsKCQlmb3IgKGxldCBlID0gMDsgZSA8IGRlbGF1bnkudHJpYW5nbGVzLmxlbmd0aDsgZSsrKSB7CgkJCWlmIChlID4gZGVsYXVueS5oYWxmZWRnZXNbZV0pIHsKCQkJCWNvbnN0IHAgPSBkZWxhdW55LnRyaWFuZ2xlc1tlXTsKCQkJCWNvbnN0IHEgPSBkZWxhdW55LnRyaWFuZ2xlc1soZSAlIDMgPT09IDIpID8gZSAtIDIgOiBlICsgMV07CgkJCQlhbnN3ZXIucHVzaChbcCwgcV0pOwoJCQl9OwoJCX07CgkJcmV0dXJuIGFuc3dlcjsKCQk+Cgl9",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    const delauny = _self.triangulation;
    const answer = [];
    for (let e = 0; e < delauny.triangles.length; e++) {
      if (e > delauny.halfedges[e]) {
        const p = delauny.triangles[e];
        const q = delauny.triangles[(e % 3 === 2) ? e - 2 : e + 1];
        answer.push([p, q]);
      }
    }
    return answer;
  }, ["self"]),
], [
  ["uncheckedFaceIndices"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gQXJyYXkuZnJvbShfc2VsZi50cmlhbmd1bGF0aW9uLnRyaWFuZ2xlcyk7CgkJPgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return Array.from(_self.triangulation.triangles);
  }, ["self"]),
], [
  ["uncheckedHalfEdges"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gQXJyYXkuZnJvbShfc2VsZi50cmlhbmd1bGF0aW9uLmhhbGZlZGdlcyk7CgkJPgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return Array.from(_self.triangulation.halfedges);
  }, ["self"]),
], [
  ["uncheckedVoronoiEdgeList"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQljb25zdCBkZWxhdW5heSA9IF9zZWxmLnRyaWFuZ3VsYXRpb247CgkJY29uc3QgYW5zd2VyID0gW107CgkJZm9yIChsZXQgZSA9IDA7IGUgPCBkZWxhdW5heS50cmlhbmdsZXMubGVuZ3RoOyBlKyspIHsKCQkJaWYgKGUgPCBkZWxhdW5heS5oYWxmZWRnZXNbZV0pIHsKCQkJCWNvbnN0IHAgPSBNYXRoLmZsb29yKGUgLyAzKTs7CgkJCQljb25zdCBxID0gTWF0aC5mbG9vcihkZWxhdW5heS5oYWxmZWRnZXNbZV0gLyAzKTsKCQkJCWFuc3dlci5wdXNoKFtwLCBxXSk7CgkJCX0KCQl9OwoJCXJldHVybiBhbnN3ZXI7CgkJPgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    const delaunay = _self.triangulation;
    const answer = [];
    for (let e = 0; e < delaunay.triangles.length; e++) {
      if (e < delaunay.halfedges[e]) {
        const p = Math.floor(e / 3);
        const q = Math.floor(delaunay.halfedges[e] / 3);
        answer.push([p, q]);
      }
    }
    return answer;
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
  "eyA6c2VsZiB8CgkJWzFMIC4uIHNlbGYudmVydGV4Q291bnRdCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _listRange_2(1n, _vertexCount_1(_self));
  }, ["self"]),
], [
  ["voronoiEdgeList"],
  ["self"],
  "eyA6c2VsZiB8CgkJSW50ZWdlcihzZWxmLnVuY2hlY2tlZFZvcm9ub2lFZGdlTGlzdCkgKyAxTAoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _plusSign_2(_Integer_1(_uncheckedVoronoiEdgeList_1(_self)), 1n);
  }, ["self"]),
], [
  ["voronoiExteriorCellRays"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGFuc3dlciA9IFtzZWxmLnZlcnRleENvdW50LCAyXS56ZXJvZXM7CgkJbGV0IGh1bGwgPSBzZWxmLmNvbnZleEh1bGxJbmRpY2VzOwoJCWxldCBjb29yZCA9IHNlbGYudW5jaGVja2VkQ29vcmRpbmF0ZXM7CgkJbGV0IGggPSBodWxsLmxhc3Q7CgkJbGV0IHAxID0gaDsKCQlsZXQgeDEgPSBjb29yZFsyICogaCArIDFdOwoJCWxldCB5MSA9IGNvb3JkWzIgKiBoICsgMl07CgkJMS50b0RvKGh1bGwuc2l6ZSkgeyA6aSB8CgkJCWggOj0gaHVsbFtpXTsKCQkJbGV0IHAwID0gcDE7CgkJCWxldCB4MCA9IHgxOwoJCQlsZXQgeTAgPSB5MTsKCQkJcDEgOj0gaDsKCQkJeDEgOj0gY29vcmRbMiAqIGggKyAxXTsKCQkJeTEgOj0gY29vcmRbMiAqIGggKyAyXTsKCQkJbGV0IHggPSB4MSAtIHgwOwoJCQlsZXQgeSA9IHkwIC0geTE7CgkJCWFuc3dlcltwMCArIDFdIDo9IGFuc3dlcltwMV0gOj0gW3ksIHhdCgkJfTsKCQlhbnN3ZXIKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _answer = _zeroes_1([_vertexCount_1(_self), 2n]);
    let _hull = _convexHullIndices_1(_self);
    let _coord = _uncheckedCoordinates_1(_self);
    let _h = _last_1(_hull);
    let _p1 = _h;
    let _x1 = _at_2(_coord, _plusSign_2(_asterisk_2(2n, _h), 1n));
    let _y1 = _at_2(_coord, _plusSign_2(_asterisk_2(2n, _h), 2n));
    _toDo_3(
      1n,
      _size_1(_hull),
      sl.annotateFunction(function (_i) {
        /* Statements */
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
      }, ["i"]),
    );
    return _answer;
  }, ["self"]),
], [
  ["voronoiVertexCoordinates"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHZlcnRpY2VzID0gc2VsZi52ZXJ0ZXhDb29yZGluYXRlczsKCQlzZWxmLmZhY2VJbmRpY2VzLmNvbGxlY3QgeyA6ZWFjaCB8CgkJCXZlcnRpY2VzLmF0QWxsKGVhY2gpLlRyaWFuZ2xlLmNpcmN1bWNlbnRlcgoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _vertices = _vertexCoordinates_1(_self);
    return _collect_2(
      _faceIndices_1(_self),
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _circumcenter_1(_Triangle_1(_atAll_2(_vertices, _each)));
      }, ["each"]),
    );
  }, ["self"]),
]]);
_declareMethodList_3(["List"], "DelaunayTriangulation", [[
  ["DelaunayTriangulation"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IFttLCBuXSA9IHNlbGYuc2hhcGU7CgkJKG4gPSAyKS5pZiB7CgkJCWxldCBjb29yZGluYXRlVmVjdG9yID0gRmxvYXQ2NEFycmF5KHNlbGYuc2l6ZSAqIDIsIDApOwoJCQlsZXQgaW5kZXggPSAxOwoJCQlzZWxmLmRvIHsgOmVhY2ggfAoJCQkJbGV0IFt4LCB5XSA9IGVhY2g7CgkJCQljb29yZGluYXRlVmVjdG9yW2luZGV4XSA6PSB4OwoJCQkJY29vcmRpbmF0ZVZlY3RvcltpbmRleCArIDFdIDo9IHk7CgkJCQlpbmRleCA6PSBpbmRleCArIDIKCQkJfTsKCQkJdW5jaGVja2VkRGVsYXVuYXlUcmlhbmd1bGF0aW9uKAoJCQkJc2VsZiwKCQkJCXByaW1pdGl2ZURlbGF1bmF5VHJpYW5ndWxhdGlvbihjb29yZGluYXRlVmVjdG9yKQoJCQkpCgkJfSB7CgkJCXNlbGYuZXJyb3IoJ0RlbGF1bmF5VHJpYW5ndWxhdGlvbjogbm90IHR3byBjb2x1bW4gbWF0cml4JykKCQl9Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let __SplVar1 = _assertIsOfSize_2(_shape_1(_self), 2n);
    let _m = _at_2(__SplVar1, 1n);
    let _n = _at_2(__SplVar1, 2n);
    return _if_3(
      _equalsSign_2(_n, 2n),
      sl.annotateFunction(function () {
        /* Statements */
        let _coordinateVector = _Float64Array_2(
          _asterisk_2(_size_1(_self), 2n),
          0n,
        );
        let _index = 1n;
        _do_2(
          _self,
          sl.annotateFunction(function (_each) {
            /* Statements */
            let __SplVar2 = _assertIsOfSize_2(_each, 2n);
            let _x = _at_2(__SplVar2, 1n);
            let _y = _at_2(__SplVar2, 2n);
            _putInPlace_3(_coordinateVector, _index, _x);
            _putInPlace_3(_coordinateVector, _plusSign_2(_index, 1n), _y);
            return _index = _plusSign_2(_index, 2n);
          }, ["each"]),
        );
        return _uncheckedDelaunayTriangulation_2(
          _self,
          _primitiveDelaunayTriangulation_1(_coordinateVector),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "DelaunayTriangulation: not two column matrix");
      }, []),
    );
  }, ["self"]),
], [
  ["convexHull"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5hdEFsbCgKCQkJc2VsZi5jb252ZXhIdWxsSW5kaWNlcwoJCSkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _atAll_2(_self, _convexHullIndices_1(_self));
  }, ["self"]),
], [
  ["convexHullIndices"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5EZWxhdW5heVRyaWFuZ3VsYXRpb24uY29udmV4SHVsbEluZGljZXMKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _convexHullIndices_1(_DelaunayTriangulation_1(_self));
  }, ["self"]),
], [
  ["delaunayMesh"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZgoJCS5EZWxhdW5heVRyaWFuZ3VsYXRpb24KCQkucG9seWdvbk1lc2gKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _polygonMesh_1(_DelaunayTriangulation_1(_self));
  }, ["self"]),
]]);
_declareMethodList_3(["Float64Array"], "DelaunayTriangulation", [[
  ["primitiveDelaunayTriangulation"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gbmV3IHNsLkRlbGF1bmF0b3IoX3NlbGYpOwoJCT4KCX0=",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return new sl.Delaunator(_self);
  }, ["self"]),
]]);
