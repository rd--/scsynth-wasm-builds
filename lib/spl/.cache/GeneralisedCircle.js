_declareType_6(
  "GeneralisedCircle",
  false,
  "GeneralisedCircle",
  ["@Object", "@Store", "@Equal", "@Geometry"],
  ["c", "alpha", "d"],
  "Float",
);
_declareMethodList_3(["GeneralisedCircle"], "GeneralisedCircle", [[
  ["Circle", "generalisedCircleToCircle"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IFtjLCBhbHBoYSwgX10gPSBzZWxmLmFzc2VydElzQ2lyY2xlLmNvZWZmaWNpZW50TGlzdDsKCQlsZXQgW2EsIGJdID0gYWxwaGEucmVhbEltYWdpbmFyeTsKCQlDaXJjbGUoCgkJCVthLm5lZ2F0ZSwgYl0gLyBjLAoJCQkoc2VsZi5kaXNjcmltaW5hbnQgLyBjLnNxdWFyZSkuc3FydAoJCSkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let __SplVar1 = _assertIsOfSize_2(
      _coefficientList_1(_assertIsCircle_1(_self)),
      3n,
    );
    let _c = _at_2(__SplVar1, 1n);
    let _alpha = _at_2(__SplVar1, 2n);
    let __SplUnused12 = _at_2(__SplVar1, 3n);
    let __SplVar2 = _assertIsOfSize_2(_realImaginary_1(_alpha), 2n);
    let _a = _at_2(__SplVar2, 1n);
    let _b = _at_2(__SplVar2, 2n);
    return _Circle_2(
      _solidus_2([_negate_1(_a), _b], _c),
      _sqrt_1(_solidus_2(_discriminant_1(_self), _square_1(_c))),
    );
  }, ["self"]),
], [
  ["InfiniteLine", "generalisedCircleToInfiniteLine"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IFthLCBiLCBjXSA9IHNlbGYubGluZUVxdWF0aW9uOwoJCUluZmluaXRlTGluZShhLCBiLCBjKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let __SplVar3 = _assertIsOfSize_2(_lineEquation_1(_self), 3n);
    let _a = _at_2(__SplVar3, 1n);
    let _b = _at_2(__SplVar3, 2n);
    let _c = _at_2(__SplVar3, 3n);
    return _InfiniteLine_3(_a, _b, _c);
  }, ["self"]),
], [
  ["Point", "generalisedCircleToPoint"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IFtjLCBhbHBoYSwgX10gPSBzZWxmLmFzc2VydElzUG9pbnQuY29lZmZpY2llbnRMaXN0OwoJCWxldCBbciwgaV0gPSBhbHBoYS5yZWFsSW1hZ2luYXJ5OwoJCVBvaW50KAoJCQlbci5uZWdhdGUsIGldIC8gYwoJCSkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let __SplVar4 = _assertIsOfSize_2(
      _coefficientList_1(_assertIsPoint_1(_self)),
      3n,
    );
    let _c = _at_2(__SplVar4, 1n);
    let _alpha = _at_2(__SplVar4, 2n);
    let __SplUnused13 = _at_2(__SplVar4, 3n);
    let __SplVar5 = _assertIsOfSize_2(_realImaginary_1(_alpha), 2n);
    let _r = _at_2(__SplVar5, 1n);
    let _i = _at_2(__SplVar5, 2n);
    return _Point_1(_solidus_2([_negate_1(_r), _i], _c));
  }, ["self"]),
], [
  ["assertIsCircle"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5hc3NlcnQoJ0dlbmVyYWxpc2VkQ2lyY2xlOiBub3QgY2lyY2xlJykgeyBzZWxmLmlzQ2lyY2xlIH0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _assert_3(
      _self,
      "GeneralisedCircle: not circle",
      sl.annotateFunction(function () {
        /* Statements */
        return _isCircle_1(_self);
      }, []),
    );
  }, ["self"]),
], [
  ["assertIsLine"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5hc3NlcnQoJ0dlbmVyYWxpc2VkQ2lyY2xlOiBub3QgbGluZScpIHsgc2VsZi5pc0xpbmUgfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _assert_3(
      _self,
      "GeneralisedCircle: not line",
      sl.annotateFunction(function () {
        /* Statements */
        return _isLine_1(_self);
      }, []),
    );
  }, ["self"]),
], [
  ["assertIsPoint"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5hc3NlcnQoJ0dlbmVyYWxpc2VkQ2lyY2xlOiBub3QgcG9pbnQnKSB7IHNlbGYuaXNQb2ludCB9Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _assert_3(
      _self,
      "GeneralisedCircle: not point",
      sl.annotateFunction(function () {
        /* Statements */
        return _isPoint_1(_self);
      }, []),
    );
  }, ["self"]),
], [
  ["coefficientList"],
  ["self"],
  "eyA6c2VsZiB8CgkJW3NlbGYuYywgc2VsZi5hbHBoYSwgc2VsZi5kXQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return [_c_1(_self), _alpha_1(_self), _d_1(_self)];
  }, ["self"]),
], [
  ["discriminant"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IFtjLCBhbHBoYSwgZF0gPSBzZWxmLmNvZWZmaWNpZW50TGlzdDsKCQlhbHBoYS5hYnMuc3F1YXJlIC0gKGMgKiBkKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let __SplVar6 = _assertIsOfSize_2(_coefficientList_1(_self), 3n);
    let _c = _at_2(__SplVar6, 1n);
    let _alpha = _at_2(__SplVar6, 2n);
    let _d = _at_2(__SplVar6, 3n);
    return _hyphenMinus_2(_square_1(_abs_1(_alpha)), _asterisk_2(_c, _d));
  }, ["self"]),
], [
  ["distanceFromOrigin"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IFtjLCBhbHBoYSwgZF0gPSBzZWxmLmFzc2VydElzTGluZS5jb2VmZmljaWVudExpc3Q7CgkJKGFscGhhLmFicyA+IDEuMEUtMTIpLmlmIHsKCQkJZC5hYnMgLyAoMiAqIGFscGhhLmFicykKCQl9IHsKCQkJSW5maW5pdHkKCQl9Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let __SplVar7 = _assertIsOfSize_2(
      _coefficientList_1(_assertIsLine_1(_self)),
      3n,
    );
    let _c = _at_2(__SplVar7, 1n);
    let _alpha = _at_2(__SplVar7, 2n);
    let _d = _at_2(__SplVar7, 3n);
    return _if_3(
      _greaterThanSign_2(_abs_1(_alpha), _times_2(1.0, _power_2(10.0, -12.0))),
      sl.annotateFunction(function () {
        /* Statements */
        return _solidus_2(_abs_1(_d), _asterisk_2(2n, _abs_1(_alpha)));
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return Infinity;
      }, []),
    );
  }, ["self"]),
], [
  ["embeddingDimension"],
  ["unused"],
  "eyA6dW51c2VkIHwKCQkyCgl9",
  sl.annotateFunction(function (_unused) {
    /* Statements */
    return 2n;
  }, ["unused"]),
], [
  ["implicitEquation"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IFtjLCBhbHBoYSwgZF0gPSBzZWxmLmNvZWZmaWNpZW50TGlzdDsKCQlsZXQgW2EsIGJdID0gYWxwaGEucmVhbEltYWdpbmFyeTsKCQl7IDp4IDp5IHwKCQkJKGMgKiAoeC5zcXVhcmUgKyB5LnNxdWFyZSkpICsgKDIuMCAqICgoYSAqIHgpIC0gKGIgKiB5KSkpICsgZAoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let __SplVar8 = _assertIsOfSize_2(_coefficientList_1(_self), 3n);
    let _c = _at_2(__SplVar8, 1n);
    let _alpha = _at_2(__SplVar8, 2n);
    let _d = _at_2(__SplVar8, 3n);
    let __SplVar9 = _assertIsOfSize_2(_realImaginary_1(_alpha), 2n);
    let _a = _at_2(__SplVar9, 1n);
    let _b = _at_2(__SplVar9, 2n);
    return sl.annotateFunction(function (_x, _y) {
      /* Statements */
      return _plusSign_2(
        _plusSign_2(
          _asterisk_2(_c, _plusSign_2(_square_1(_x), _square_1(_y))),
          _asterisk_2(
            2.0,
            _hyphenMinus_2(_asterisk_2(_a, _x), _asterisk_2(_b, _y)),
          ),
        ),
        _d,
      );
    }, ["x", "y"]);
  }, ["self"]),
], [
  ["isCircle"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc0xpbmUubm90ICYgewoJCQlzZWxmLmRpc2NyaW1pbmFudCA+IDEuMEUtMTIKCQl9Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _ampersand_2(
      _not_1(_isLine_1(_self)),
      sl.annotateFunction(function () {
        /* Statements */
        return _greaterThanSign_2(
          _discriminant_1(_self),
          _times_2(1.0, _power_2(10.0, -12.0)),
        );
      }, []),
    );
  }, ["self"]),
], [
  ["isLine"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jLmlzVmVyeUNsb3NlKDApCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _isVeryClose_2(_c_1(_self), 0n);
  }, ["self"]),
], [
  ["isPoint"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc0xpbmUubm90ICYgewoJCQlzZWxmLmRpc2NyaW1pbmFudC5pc1ZlcnlDbG9zZSgwKQoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _ampersand_2(
      _not_1(_isLine_1(_self)),
      sl.annotateFunction(function () {
        /* Statements */
        return _isVeryClose_2(_discriminant_1(_self), 0n);
      }, []),
    );
  }, ["self"]),
], [
  ["lineEquation"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IFtfLCBhbHBoYSwgZF0gPSBzZWxmLmFzc2VydElzTGluZS5jb2VmZmljaWVudExpc3Q7CgkJbGV0IFthLCBiXSA9IGFscGhhLnJlYWxJbWFnaW5hcnk7CgkJW2EsIC0xLjAgKiBiLCBkIC8gMi4wXQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let __SplVar10 = _assertIsOfSize_2(
      _coefficientList_1(_assertIsLine_1(_self)),
      3n,
    );
    let __SplUnused14 = _at_2(__SplVar10, 1n);
    let _alpha = _at_2(__SplVar10, 2n);
    let _d = _at_2(__SplVar10, 3n);
    let __SplVar11 = _assertIsOfSize_2(_realImaginary_1(_alpha), 2n);
    let _a = _at_2(__SplVar11, 1n);
    let _b = _at_2(__SplVar11, 2n);
    return [_a, _asterisk_2(-1.0, _b), _solidus_2(_d, 2.0)];
  }, ["self"]),
]]);
_declareMethodList_3(["Float", "@ImplicitFloat"], "GeneralisedCircle", [[
  ["GeneralisedCircle"],
  ["c", "alpha", "d"],
  "eyA6YyA6YWxwaGEgOmQgfAoJCXVuY2hlY2tlZEdlbmVyYWxpc2VkQ2lyY2xlKAoJCQlGbG9hdChjKSwKCQkJYWxwaGEuYXNzZXJ0SXNDb21wbGV4LAoJCQlGbG9hdChkKQoJCSkKCX0=",
  sl.annotateFunction(function (_c, _alpha, _d) {
    /* Statements */
    return _uncheckedGeneralisedCircle_3(
      _Float_1(_c),
      _assertIsComplex_1(_alpha),
      _Float_1(_d),
    );
  }, ["c", "alpha", "d"]),
]]);
