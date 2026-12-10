_declareType_6(
  "InfinitePlane",
  false,
  "InfinitePlane",
  ["@Object", "@Store", "@Equal"],
  ["a", "b", "c", "d"],
  "@Number",
);
_declareMethodList_3(["InfinitePlane"], "InfinitePlane", [[
  ["area"],
  ["self"],
  "eyA6c2VsZiB8CgkJSW5maW5pdHkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return Infinity;
  }, ["self"]),
], [
  ["dihedralAngle"],
  ["self", "aPlane"],
  "eyA6c2VsZiA6YVBsYW5lIHwKCQlzZWxmLnVuaXROb3JtYWwuZG90KGFQbGFuZS51bml0Tm9ybWFsKS5hcmNDb3MKCX0=",
  sl.annotateFunction(function (_self, _aPlane) {
    /* Statements */
    return _arcCos_1(_dot_2(_unitNormal_1(_self), _unitNormal_1(_aPlane)));
  }, ["self", "aPlane"]),
], [
  ["dimension"],
  ["self"],
  "eyA6c2VsZiB8CgkJMgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return 2n;
  }, ["self"]),
], [
  ["distance"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5oZXNzaWFuTm9ybWFsRm9ybS5zZWNvbmQKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _second_1(_hessianNormalForm_1(_self));
  }, ["self"]),
], [
  ["distance"],
  ["self", "aPoint"],
  "eyA6c2VsZiA6YVBvaW50IHwKCQlzZWxmLnRlcm1zLnNpZ25lZFBvaW50UGxhbmVEaXN0YW5jZShhUG9pbnQuY29vcmRpbmF0ZXMpCgl9",
  sl.annotateFunction(function (_self, _aPoint) {
    /* Statements */
    return _signedPointPlaneDistance_2(
      _terms_1(_self),
      _coordinates_1(_aPoint),
    );
  }, ["self", "aPoint"]),
], [
  ["embeddingDimension"],
  ["self"],
  "eyA6c2VsZiB8CgkJMwoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return 3n;
  }, ["self"]),
], [
  ["hessianNormalForm"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IFthLCBiLCBjLCBkXSA9IHNlbGYudGVybXM7CgkJbGV0IHogPSAoKGEgKiBhKSArIChiICogYikgKyAoYyAqIGMpKS5zcXJ0OwoJCWxldCBuID0gW2EgYiBjXSAvIHo7CgkJbGV0IHAgPSBkIC8gejsKCQlbbiwgcF0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let __SplVar1 = _assertIsOfSize_2(_terms_1(_self), 4n);
    let _a = _at_2(__SplVar1, 1n);
    let _b = _at_2(__SplVar1, 2n);
    let _c = _at_2(__SplVar1, 3n);
    let _d = _at_2(__SplVar1, 4n);
    let _z = _sqrt_1(
      _plusSign_2(
        _plusSign_2(_asterisk_2(_a, _a), _asterisk_2(_b, _b)),
        _asterisk_2(_c, _c),
      ),
    );
    let _n = _solidus_2([_a, _b, _c], _z);
    let _p = _solidus_2(_d, _z);
    return [_n, _p];
  }, ["self"]),
], [
  ["includes"],
  ["self", "aPoint"],
  "eyA6c2VsZiA6YVBvaW50IHwKCQlzZWxmLnRlcm1zLnBvaW50UGxhbmVEaXN0YW5jZShhUG9pbnQpLmlzVmVyeUNsb3NlKDApCgl9",
  sl.annotateFunction(function (_self, _aPoint) {
    /* Statements */
    return _isVeryClose_2(_pointPlaneDistance_2(_terms_1(_self), _aPoint), 0n);
  }, ["self", "aPoint"]),
], [
  ["intercepts"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IG4gPSBzZWxmLmQubmVnYXRlOwoJCVsKCQkJbiAvIHNlbGYuYSwKCQkJbiAvIHNlbGYuYiwKCQkJbiAvIHNlbGYuYwoJCV0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _n = _negate_1(_d_1(_self));
    return [
      _solidus_2(_n, _a_1(_self)),
      _solidus_2(_n, _b_1(_self)),
      _solidus_2(_n, _c_1(_self)),
    ];
  }, ["self"]),
], [
  ["surfaceNormal"],
  ["self"],
  "eyA6c2VsZiB8CgkJW3NlbGYuYSwgc2VsZi5iLCBzZWxmLmNdCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return [_a_1(_self), _b_1(_self), _c_1(_self)];
  }, ["self"]),
], [
  ["terms"],
  ["self"],
  "eyA6c2VsZiB8CgkJW3NlbGYuYSwgc2VsZi5iLCBzZWxmLmMsIHNlbGYuZF0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return [_a_1(_self), _b_1(_self), _c_1(_self), _d_1(_self)];
  }, ["self"]),
], [
  ["unitNormal"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5oZXNzaWFuTm9ybWFsRm9ybS5maXJzdAoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _first_1(_hessianNormalForm_1(_self));
  }, ["self"]),
]]);
_declareMethodList_3(["@Number"], "InfinitePlane", [[
  ["InfinitePlane"],
  ["a", "b", "c", "d"],
  "eyA6YSA6YiA6YyA6ZCB8CgkJdW5jaGVja2VkSW5maW5pdGVQbGFuZShhLCBiLCBjLCBkKQoJfQ==",
  sl.annotateFunction(function (_a, _b, _c, _d) {
    /* Statements */
    return _uncheckedInfinitePlane_4(_a, _b, _c, _d);
  }, ["a", "b", "c", "d"]),
]]);
_declareMethodList_3(["List"], "InfinitePlane", [[
  ["InfinitePlane"],
  ["p1", "p2", "p3"],
  "eyA6cDEgOnAyIDpwMyB8CgkJbGV0IFt4MSwgeTEsIHoxXSA9IHAxOwoJCWxldCBbeDIsIHkyLCB6Ml0gPSBwMjsKCQlsZXQgW3gzLCB5MywgejNdID0gcDM7CgkJbGV0IGEgPSAoeTEgKiAoejIgLSB6MykpICsgKHkyICogKHozIC0gejEpKSArICh5MyAqICh6MSAtIHoyKSk7CgkJbGV0IGIgPSAoejEgKiAoeDIgLSB4MykpICsgKHoyICogKHgzIC0geDEpKSArICh6MyAqICh4MSAtIHgyKSk7CgkJbGV0IGMgPSAoeDEgKiAoeTIgLSB5MykpICsgKHgyICogKHkzIC0geTEpKSArICh4MyAqICh5MSAtIHkyKSk7CgkJbGV0IGQgPSAoW2EgYiBjXSAqIHAxKS5zdW0ubmVnYXRlOwoJCVthIGIgY10uYWxsU2F0aXNmeShpc0ludGVnZXJWYWx1ZWROdW1iZXIvMSkuaWZUcnVlIHsKCQkJbGV0IHogPSBbYSBiIGNdLmdjZDsKCQkJW2EsIGIsIGMsIGRdIDo9IFthIGIgYyBkXSAvIHoKCQl9OwoJCVthIGIgY10uYWxsU2F0aXNmeShpc05vblBvc2l0aXZlLzEpLmlmVHJ1ZSB7CgkJCVthLCBiLCBjLCBkXSA6PSBbYSBiIGMgZF0ubmVnYXRlCgkJfTsKCQlJbmZpbml0ZVBsYW5lKGEsIGIsIGMsIGQpCgl9",
  sl.annotateFunction(function (_p1, _p2, _p3) {
    /* Statements */
    let __SplVar2 = _assertIsOfSize_2(_p1, 3n);
    let _x1 = _at_2(__SplVar2, 1n);
    let _y1 = _at_2(__SplVar2, 2n);
    let _z1 = _at_2(__SplVar2, 3n);
    let __SplVar3 = _assertIsOfSize_2(_p2, 3n);
    let _x2 = _at_2(__SplVar3, 1n);
    let _y2 = _at_2(__SplVar3, 2n);
    let _z2 = _at_2(__SplVar3, 3n);
    let __SplVar4 = _assertIsOfSize_2(_p3, 3n);
    let _x3 = _at_2(__SplVar4, 1n);
    let _y3 = _at_2(__SplVar4, 2n);
    let _z3 = _at_2(__SplVar4, 3n);
    let _a = _plusSign_2(
      _plusSign_2(
        _asterisk_2(_y1, _hyphenMinus_2(_z2, _z3)),
        _asterisk_2(_y2, _hyphenMinus_2(_z3, _z1)),
      ),
      _asterisk_2(_y3, _hyphenMinus_2(_z1, _z2)),
    );
    let _b = _plusSign_2(
      _plusSign_2(
        _asterisk_2(_z1, _hyphenMinus_2(_x2, _x3)),
        _asterisk_2(_z2, _hyphenMinus_2(_x3, _x1)),
      ),
      _asterisk_2(_z3, _hyphenMinus_2(_x1, _x2)),
    );
    let _c = _plusSign_2(
      _plusSign_2(
        _asterisk_2(_x1, _hyphenMinus_2(_y2, _y3)),
        _asterisk_2(_x2, _hyphenMinus_2(_y3, _y1)),
      ),
      _asterisk_2(_x3, _hyphenMinus_2(_y1, _y2)),
    );
    let _d = _negate_1(_sum_1(_asterisk_2([_a, _b, _c], _p1)));
    _ifTrue_2(
      _allSatisfy_2([_a, _b, _c], _isIntegerValuedNumber_1),
      sl.annotateFunction(function () {
        /* Statements */
        let _z = _gcd_1([_a, _b, _c]);
        return _nullaryApply_1(sl.annotateFunction(function () {
          /* Statements */
          let __SplVar5 = _solidus_2([_a, _b, _c, _d], _z);
          _a = _at_2(__SplVar5, 1n);
          _b = _at_2(__SplVar5, 2n);
          _c = _at_2(__SplVar5, 3n);
          return _d = _at_2(__SplVar5, 4n);
        }, []));
      }, []),
    );
    _ifTrue_2(
      _allSatisfy_2([_a, _b, _c], _isNonPositive_1),
      sl.annotateFunction(function () {
        /* Statements */
        return _nullaryApply_1(sl.annotateFunction(function () {
          /* Statements */
          let __SplVar6 = _negate_1([_a, _b, _c, _d]);
          _a = _at_2(__SplVar6, 1n);
          _b = _at_2(__SplVar6, 2n);
          _c = _at_2(__SplVar6, 3n);
          return _d = _at_2(__SplVar6, 4n);
        }, []));
      }, []),
    );
    return _InfinitePlane_4(_a, _b, _c, _d);
  }, ["p1", "p2", "p3"]),
], [
  ["InfinitePlane", "asInfinitePlane"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc1ZlY3Rvci5pZiB7CgkJCWxldCBbYSwgYiwgYywgZF0gPSBzZWxmOwoJCQlJbmZpbml0ZVBsYW5lKGEsIGIsIGMsIGQpCgkJfSB7CgkJCXNlbGYuaXNNYXRyaXguaWYgewoJCQkJbGV0IFtwMSwgcDIsIHAzXSA9IHNlbGY7CgkJCQlJbmZpbml0ZVBsYW5lKHAxLCBwMiwgcDMpCgkJCX0gewoJCQkJc2VsZi5lcnJvcignTGlzdD4+YXNJbmZpbml0ZVBsYW5lJykKCQkJfQoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isVector_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        let __SplVar7 = _assertIsOfSize_2(_self, 4n);
        let _a = _at_2(__SplVar7, 1n);
        let _b = _at_2(__SplVar7, 2n);
        let _c = _at_2(__SplVar7, 3n);
        let _d = _at_2(__SplVar7, 4n);
        return _InfinitePlane_4(_a, _b, _c, _d);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _isMatrix_1(_self),
          sl.annotateFunction(function () {
            /* Statements */
            let __SplVar8 = _assertIsOfSize_2(_self, 3n);
            let _p1 = _at_2(__SplVar8, 1n);
            let _p2 = _at_2(__SplVar8, 2n);
            let _p3 = _at_2(__SplVar8, 3n);
            return _InfinitePlane_3(_p1, _p2, _p3);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _error_2(_self, "List>>asInfinitePlane");
          }, []),
        );
      }, []),
    );
  }, ["self"]),
]]);
