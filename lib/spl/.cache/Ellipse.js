_declareType_6(
  "Ellipse",
  false,
  "Ellipse",
  ["@Object", "@Equal", "@Geometry"],
  ["center", "radii"],
  "List",
);
_declareMethodList_3(["Ellipse"], "Ellipse", [[
  ["area"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IFtyeCwgcnldID0gc2VsZi5yYWRpaTsKCQkocnggKiByeSkucGkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let __SplVar1 = _assertIsOfSize_2(_radii_1(_self), 2n);
    let _rx = _at_2(__SplVar1, 1n);
    let _ry = _at_2(__SplVar1, 2n);
    return _pi_1(_asterisk_2(_rx, _ry));
  }, ["self"]),
], [
  ["axisAlignedBoundingBox"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGMgPSBzZWxmLmNlbnRlcjsKCQlsZXQgW2EsIGJdID0gc2VsZi5yYWRpaTsKCQlsZXQgdSA9IFthIDBdOwoJCWxldCB2ID0gWzAgYl07CgkJZWxsaXBzZUF4aXNBbGlnbmVkQm91bmRpbmdCb3goYywgdSwgdikKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _c = _center_1(_self);
    let __SplVar2 = _assertIsOfSize_2(_radii_1(_self), 2n);
    let _a = _at_2(__SplVar2, 1n);
    let _b = _at_2(__SplVar2, 2n);
    let _u = [_a, 0n];
    let _v = [0n, _b];
    return _ellipseAxisAlignedBoundingBox_3(_c, _u, _v);
  }, ["self"]),
], [
  ["boundingBox"],
  ["self"],
  "eyA6c2VsZiB8CgkJWwoJCQlzZWxmLmNlbnRlciAtIHNlbGYucmFkaWksCgkJCXNlbGYuY2VudGVyICsgc2VsZi5yYWRpaQoJCV0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return [
      _hyphenMinus_2(_center_1(_self), _radii_1(_self)),
      _plusSign_2(_center_1(_self), _radii_1(_self)),
    ];
  }, ["self"]),
], [
  ["coVertex"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi52ZXJ0ZXhDb29yZGluYXRlcy5hdCgyKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _at_2(_vertexCoordinates_1(_self), 2n);
  }, ["self"]),
], [
  ["eccentricity"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IFthLCBiXSA9IHNlbGYubWFqb3JNaW5vckF4ZXM7CgkJKDEgLSAoYiAvIGEpLnNxdWFyZSkuc3FydAoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let __SplVar3 = _assertIsOfSize_2(_majorMinorAxes_1(_self), 2n);
    let _a = _at_2(__SplVar3, 1n);
    let _b = _at_2(__SplVar3, 2n);
    return _sqrt_1(_hyphenMinus_2(1n, _square_1(_solidus_2(_b, _a))));
  }, ["self"]),
], [
  ["embeddingDimension"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jZW50ZXIuc2l6ZQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _size_1(_center_1(_self));
  }, ["self"]),
], [
  ["foci"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGMgPSBzZWxmLmNlbnRlcjsKCQlsZXQgZSA9IHNlbGYubGluZWFyRWNjZW50cmljaXR5OwoJCWxldCBmMSA9IGMgKyBbZSwgMF07CgkJbGV0IGYyID0gYyAtIFtlLCAwXTsKCQlbZjEsIGYyXQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _c = _center_1(_self);
    let _e = _linearEccentricity_1(_self);
    let _f1 = _plusSign_2(_c, [_e, 0n]);
    let _f2 = _hyphenMinus_2(_c, [_e, 0n]);
    return [_f1, _f2];
  }, ["self"]),
], [
  ["implicitEquation"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IFt4MCwgeTBdID0gc2VsZi5jZW50ZXI7CgkJbGV0IFthLCBiXSA9IHNlbGYucmFkaWk7CgkJeyA6eCA6eSB8CgkJCSgoeCAtIHgwKS5zcXVhcmUgLyBhLnNxdWFyZSkgKyAoKHkgLSB5MCkuc3F1YXJlIC8gYi5zcXVhcmUpIC0gMS4wCgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let __SplVar4 = _assertIsOfSize_2(_center_1(_self), 2n);
    let _x0 = _at_2(__SplVar4, 1n);
    let _y0 = _at_2(__SplVar4, 2n);
    let __SplVar5 = _assertIsOfSize_2(_radii_1(_self), 2n);
    let _a = _at_2(__SplVar5, 1n);
    let _b = _at_2(__SplVar5, 2n);
    return sl.annotateFunction(function (_x, _y) {
      /* Statements */
      return _hyphenMinus_2(
        _plusSign_2(
          _solidus_2(_square_1(_hyphenMinus_2(_x, _x0)), _square_1(_a)),
          _solidus_2(_square_1(_hyphenMinus_2(_y, _y0)), _square_1(_b)),
        ),
        1.0,
      );
    }, ["x", "y"]);
  }, ["self"]),
], [
  ["linearEccentricity"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IFthLCBiXSA9IHNlbGYubWFqb3JNaW5vckF4ZXM7CgkJKGEuc3F1YXJlIC0gYi5zcXVhcmUpLnNxcnQKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let __SplVar6 = _assertIsOfSize_2(_majorMinorAxes_1(_self), 2n);
    let _a = _at_2(__SplVar6, 1n);
    let _b = _at_2(__SplVar6, 2n);
    return _sqrt_1(_hyphenMinus_2(_square_1(_a), _square_1(_b)));
  }, ["self"]),
], [
  ["majorMinorAxes"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IFtiLCBhXSA9IHNlbGYucmFkaWkuc29ydDsKCQlbYSwgYl0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let __SplVar7 = _assertIsOfSize_2(_sort_1(_radii_1(_self)), 2n);
    let _b = _at_2(__SplVar7, 1n);
    let _a = _at_2(__SplVar7, 2n);
    return [_a, _b];
  }, ["self"]),
], [
  ["parametricEquation"],
  ["self"],
  "eyA6c2VsZiB8CgkJZWxsaXBzZUN1cnZlKHNlbGYuY2VudGVyLCBzZWxmLnJhZGlpLCAwKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _ellipseCurve_3(_center_1(_self), _radii_1(_self), 0n);
  }, ["self"]),
], [
  ["semiLatusRectum"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IFthLCBiXSA9IHNlbGYucmFkaWk7CgkJYi5zcXVhcmUgLyBhCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let __SplVar8 = _assertIsOfSize_2(_radii_1(_self), 2n);
    let _a = _at_2(__SplVar8, 1n);
    let _b = _at_2(__SplVar8, 2n);
    return _solidus_2(_square_1(_b), _a);
  }, ["self"]),
], [
  ["svgFragment"],
  ["self", "options"],
  "eyA6c2VsZiA6b3B0aW9ucyB8CgkJbGV0IHByZWNpc2lvbiA9IG9wdGlvbnNbJ3ByZWNpc2lvbiddOwoJCWxldCBbY3gsIGN5XSA9IHNlbGYuY2VudGVyOwoJCWxldCBbcngsIHJ5XSA9IHNlbGYucmFkaWk7CgkJJzxlbGxpcHNlIGN4PSIlIiBjeT0iJSIgcng9IiUiIHJ5PSIlIiAvPicuZm9ybWF0KAoJCQlbCgkJCQljeC5kZWNpbWFsU3RyaW5nVG9TY2FsZShwcmVjaXNpb24pLAoJCQkJY3kuZGVjaW1hbFN0cmluZ1RvU2NhbGUocHJlY2lzaW9uKSwKCQkJCXJ4LmRlY2ltYWxTdHJpbmdUb1NjYWxlKHByZWNpc2lvbiksCgkJCQlyeS5kZWNpbWFsU3RyaW5nVG9TY2FsZShwcmVjaXNpb24pCgkJCV0KCQkpCgl9",
  sl.annotateFunction(function (_self, _options) {
    /* Statements */
    let _precision = _at_2(_options, "precision");
    let __SplVar9 = _assertIsOfSize_2(_center_1(_self), 2n);
    let _cx = _at_2(__SplVar9, 1n);
    let _cy = _at_2(__SplVar9, 2n);
    let __SplVar10 = _assertIsOfSize_2(_radii_1(_self), 2n);
    let _rx = _at_2(__SplVar10, 1n);
    let _ry = _at_2(__SplVar10, 2n);
    return _format_2('<ellipse cx="%" cy="%" rx="%" ry="%" />', [
      _decimalStringToScale_2(_cx, _precision),
      _decimalStringToScale_2(_cy, _precision),
      _decimalStringToScale_2(_rx, _precision),
      _decimalStringToScale_2(_ry, _precision),
    ]);
  }, ["self", "options"]),
], [
  ["vertex"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi52ZXJ0ZXhDb29yZGluYXRlcy5hdCgxKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _at_2(_vertexCoordinates_1(_self), 1n);
  }, ["self"]),
], [
  ["vertexCoordinates"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IFt4LCB5XSA9IHNlbGYuY2VudGVyOwoJCWxldCBbYSwgYl0gPSBzZWxmLnJhZGlpOwoJCVsKCQkJW3ggKyBhLCB5XSwKCQkJW3gsIHkgKyBiXSwKCQkJW3ggLSBhLCB5XSwKCQkJW3gsIHkgLSBiXQoJCV0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let __SplVar11 = _assertIsOfSize_2(_center_1(_self), 2n);
    let _x = _at_2(__SplVar11, 1n);
    let _y = _at_2(__SplVar11, 2n);
    let __SplVar12 = _assertIsOfSize_2(_radii_1(_self), 2n);
    let _a = _at_2(__SplVar12, 1n);
    let _b = _at_2(__SplVar12, 2n);
    return [[_plusSign_2(_x, _a), _y], [_x, _plusSign_2(_y, _b)], [
      _hyphenMinus_2(_x, _a),
      _y,
    ], [_x, _hyphenMinus_2(_y, _b)]];
  }, ["self"]),
], [
  ["vertices"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi52ZXJ0ZXhDb29yZGluYXRlcy5maXJzdCgyKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _first_2(_vertexCoordinates_1(_self), 2n);
  }, ["self"]),
]]);
_declareMethodList_3(["List"], "Ellipse", [[
  ["Ellipse"],
  ["center", "radii"],
  "eyA6Y2VudGVyIDpyYWRpaSB8CgkJKGNlbnRlci5yYW5rID4gMSkuaWYgewoJCQljZW50ZXIud2l0aENvbGxlY3QocmFkaWksIEVsbGlwc2UvMikKCQl9IHsKCQkJKHJhZGlpLnNpemUgPSAyKS5pZiB7CgkJCQl1bmNoZWNrZWRFbGxpcHNlKGNlbnRlciwgcmFkaWkpCgkJCX0gewoJCQkJJ1NlcXVlbmNlPj5FbGxpcHNlOiBpbnZhbGlkIHJhZGlpJy5lcnJvcgoJCQl9CgkJfQoJfQ==",
  sl.annotateFunction(function (_center, _radii) {
    /* Statements */
    return _if_3(
      _greaterThanSign_2(_rank_1(_center), 1n),
      sl.annotateFunction(function () {
        /* Statements */
        return _withCollect_3(_center, _radii, _Ellipse_2);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _equalsSign_2(_size_1(_radii), 2n),
          sl.annotateFunction(function () {
            /* Statements */
            return _uncheckedEllipse_2(_center, _radii);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _error_1("Sequence>>Ellipse: invalid radii");
          }, []),
        );
      }, []),
    );
  }, ["center", "radii"]),
], [
  ["ellipseAxisAlignedBoundingBox"],
  ["c", "u", "v"],
  "eyA6YyA6dSA6diB8CgkJbGV0IGUgPSAodS5kb3QodSkgKyB2LmRvdCh2KSkuc3FydDsKCQlbYyAtIGUsIGMgKyBlXQoJfQ==",
  sl.annotateFunction(function (_c, _u, _v) {
    /* Statements */
    let _e = _sqrt_1(_plusSign_2(_dot_2(_u, _u), _dot_2(_v, _v)));
    return [_hyphenMinus_2(_c, _e), _plusSign_2(_c, _e)];
  }, ["c", "u", "v"]),
]]);
