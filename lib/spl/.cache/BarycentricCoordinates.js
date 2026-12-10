_declareType_6(
  "BarycentricCoordinates",
  false,
  "BarycentricCoordinates",
  ["@Object", "@Equal"],
  ["coordinates"],
  "List",
);
_declareMethodList_3(["BarycentricCoordinates"], "BarycentricCoordinates", [[
  ["CartesianCoordinates"],
  ["self", "aSimplex"],
  "eyA6c2VsZiA6YVNpbXBsZXggfAoJCUNhcnRlc2lhbkNvb3JkaW5hdGVzKAoJCQkoc2VsZi5jb29yZGluYXRlcyAqIGFTaW1wbGV4LmNvb3JkaW5hdGVzKS5zdW0KCQkpCgl9",
  sl.annotateFunction(function (_self, _aSimplex) {
    /* Statements */
    return _CartesianCoordinates_1(
      _sum_1(_asterisk_2(_coordinates_1(_self), _coordinates_1(_aSimplex))),
    );
  }, ["self", "aSimplex"]),
]]);
_declareMethodList_3(["List"], "BarycentricCoordinates", [[
  ["BarycentricCoordinates"],
  ["self"],
  "eyA6c2VsZiB8CgkJdW5jaGVja2VkQmFyeWNlbnRyaWNDb29yZGluYXRlcyhzZWxmKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _uncheckedBarycentricCoordinates_1(_self);
  }, ["self"]),
], [
  ["fromBarycentricCoordinates"],
  ["a", "b", "c"],
  "eyA6YSA6YiA6YyB8CgkJbGV0IHYgPSBbYSwgYiwgY107CgkJeyA6bGFtYmRhIHwKCQkJKGxhbWJkYSAqIHYpLnN1bQoJCX0KCX0=",
  sl.annotateFunction(function (_a, _b, _c) {
    /* Statements */
    let _v = [_a, _b, _c];
    return sl.annotateFunction(function (_lambda) {
      /* Statements */
      return _sum_1(_asterisk_2(_lambda, _v));
    }, ["lambda"]);
  }, ["a", "b", "c"]),
], [
  ["fromBarycentricCoordinates"],
  ["a", "b", "c", "d"],
  "eyA6YSA6YiA6YyA6ZCB8CgkJbGV0IHYgPSBbYSwgYiwgYywgZF07CgkJeyA6bGFtYmRhIHwKCQkJKGxhbWJkYSAqIHYpLnN1bQoJCX0KCX0=",
  sl.annotateFunction(function (_a, _b, _c, _d) {
    /* Statements */
    let _v = [_a, _b, _c, _d];
    return sl.annotateFunction(function (_lambda) {
      /* Statements */
      return _sum_1(_asterisk_2(_lambda, _v));
    }, ["lambda"]);
  }, ["a", "b", "c", "d"]),
], [
  ["toBarycentricCoordinates"],
  ["a", "b", "c"],
  "eyA6YSA6YiA6YyB8CgkJbGV0IHQgPSBbCgkJCVthWzFdIC0gY1sxXSwgYlsxXSAtIGNbMV1dLAoJCQlbYVsyXSAtIGNbMl0sIGJbMl0gLSBjWzJdXQoJCV07CgkJeyA6cCB8CgkJCWxldCBbdSwgdl0gPSB0LmludmVyc2UuZG90KHAgLSBjKTsKCQkJW3UsIHYsIDEgLSB1IC0gdl0KCQl9Cgl9",
  sl.annotateFunction(function (_a, _b, _c) {
    /* Statements */
    let _t = [[
      _hyphenMinus_2(_at_2(_a, 1n), _at_2(_c, 1n)),
      _hyphenMinus_2(_at_2(_b, 1n), _at_2(_c, 1n)),
    ], [
      _hyphenMinus_2(_at_2(_a, 2n), _at_2(_c, 2n)),
      _hyphenMinus_2(_at_2(_b, 2n), _at_2(_c, 2n)),
    ]];
    return sl.annotateFunction(function (_p) {
      /* Statements */
      let __SplVar1 = _assertIsOfSize_2(
        _dot_2(_inverse_1(_t), _hyphenMinus_2(_p, _c)),
        2n,
      );
      let _u = _at_2(__SplVar1, 1n);
      let _v = _at_2(__SplVar1, 2n);
      return [_u, _v, _hyphenMinus_2(_hyphenMinus_2(1n, _u), _v)];
    }, ["p"]);
  }, ["a", "b", "c"]),
], [
  ["toBarycentricCoordinates"],
  ["a", "b", "c", "d"],
  "eyA6YSA6YiA6YyA6ZCB8CgkJbGV0IGYgPSB7IDp1IDp2IDp3IDp4IHwKCQkJW3UgdiB3IHhdCgkJCS5hcnJheVBhZChbMCAwOyAwIDFdLCAxKQoJCQkudHJhbnNwb3NlCgkJCS5kZXRlcm1pbmFudAoJCX07CgkJbGV0IHogPSBmKGEsIGIsIGMsIGQpOwoJCXsgOnAgfAoJCQlsZXQgdSA9IGYocCwgYiwgYywgZCkgLyB6OwoJCQlsZXQgdiA9IGYoYSwgcCwgYywgZCkgLyB6OwoJCQlsZXQgdyA9IGYoYSwgYiwgcCwgZCkgLyB6OwoJCQlbdSwgdiwgdywgMSAtIHUgLSB2IC0gd10KCQl9Cgl9",
  sl.annotateFunction(function (_a, _b, _c, _d) {
    /* Statements */
    let _f_4 = sl.annotateFunction(function (_u, _v, _w, _x) {
      /* Statements */
      return _determinant_1(
        _transpose_1(_arrayPad_3([_u, _v, _w, _x], [[0n, 0n], [0n, 1n]], 1n)),
      );
    }, ["u", "v", "w", "x"]);
    sl.splArityCheck(_f_4, 4, "Initializer: _f_4");
    let _z = _f_4(_a, _b, _c, _d);
    return sl.annotateFunction(function (_p) {
      /* Statements */
      let _u = _solidus_2(_f_4(_p, _b, _c, _d), _z);
      let _v = _solidus_2(_f_4(_a, _p, _c, _d), _z);
      let _w = _solidus_2(_f_4(_a, _b, _p, _d), _z);
      return [
        _u,
        _v,
        _w,
        _hyphenMinus_2(_hyphenMinus_2(_hyphenMinus_2(1n, _u), _v), _w),
      ];
    }, ["p"]);
  }, ["a", "b", "c", "d"]),
], [
  ["toBarycentricCoordinatesVertexApproach"],
  ["a", "b", "c"],
  "eyA6YSA6YiA6YyB8CgkJbGV0IHYwID0gYiAtIGE7CgkJbGV0IHYxID0gYyAtIGE7CgkJbGV0IGQwMCA9IGRvdCh2MCwgdjApOwoJCWxldCBkMDEgPSBkb3QodjAsIHYxKTsKCQlsZXQgZDExID0gZG90KHYxLCB2MSk7CgkJbGV0IG0gPSAxIC8gKChkMDAgKiBkMTEpIC0gKGQwMSAqIGQwMSkpOwoJCXsgOnAgfAoJCQlsZXQgdjIgPSBwIC0gYTsKCQkJbGV0IGQyMCA9IGRvdCh2MiwgdjApOwoJCQlsZXQgZDIxID0gZG90KHYyLCB2MSk7CgkJCWxldCB2ID0gKChkMTEgKiBkMjApIC0gKGQwMSAqIGQyMSkpICogbTsKCQkJbGV0IHcgPSAoKGQwMCAqIGQyMSkgLSAoZDAxICogZDIwKSkgKiBtOwoJCQlsZXQgdSA9IDEgLSB2IC0gdzsKCQkJW3UsIHYsIHddCgkJfQoJfQ==",
  sl.annotateFunction(function (_a, _b, _c) {
    /* Statements */
    let _v0 = _hyphenMinus_2(_b, _a);
    let _v1 = _hyphenMinus_2(_c, _a);
    let _d00 = _dot_2(_v0, _v0);
    let _d01 = _dot_2(_v0, _v1);
    let _d11 = _dot_2(_v1, _v1);
    let _m = _solidus_2(
      1n,
      _hyphenMinus_2(_asterisk_2(_d00, _d11), _asterisk_2(_d01, _d01)),
    );
    return sl.annotateFunction(function (_p) {
      /* Statements */
      let _v2 = _hyphenMinus_2(_p, _a);
      let _d20 = _dot_2(_v2, _v0);
      let _d21 = _dot_2(_v2, _v1);
      let _v = _asterisk_2(
        _hyphenMinus_2(_asterisk_2(_d11, _d20), _asterisk_2(_d01, _d21)),
        _m,
      );
      let _w = _asterisk_2(
        _hyphenMinus_2(_asterisk_2(_d00, _d21), _asterisk_2(_d01, _d20)),
        _m,
      );
      let _u = _hyphenMinus_2(_hyphenMinus_2(1n, _v), _w);
      return [_u, _v, _w];
    }, ["p"]);
  }, ["a", "b", "c"]),
]]);
