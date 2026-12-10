_declareType_6(
  "Annulus",
  false,
  "Annulus",
  ["@Object", "@Store", "@Equal", "@Geometry"],
  ["center", "radii"],
  "List",
);
_declareMethodList_3(["Annulus"], "Annulus", [[
  ["area"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IFtyLCBiaWdSXSA9IHNlbGYucmFkaWk7CgkJMS5waSAqIChiaWdSICsgcikgKiAoYmlnUiAtIHIpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let __SplVar1 = _assertIsOfSize_2(_radii_1(_self), 2n);
    let _r = _at_2(__SplVar1, 1n);
    let _bigR = _at_2(__SplVar1, 2n);
    return _asterisk_2(
      _asterisk_2(_pi_1(1n), _plusSign_2(_bigR, _r)),
      _hyphenMinus_2(_bigR, _r),
    );
  }, ["self"]),
], [
  ["boundingBox"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5vdXRlckNpcmNsZS5ib3VuZGluZ0JveAoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _boundingBox_1(_outerCircle_1(_self));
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
  ["geometry"],
  ["self"],
  "eyA6c2VsZiB8CgkJR2VvbWV0cnlDb2xsZWN0aW9uKAoJCQlbCgkJCQlzZWxmLmlubmVyQ2lyY2xlLAoJCQkJc2VsZi5vdXRlckNpcmNsZQoJCQldCgkJKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _GeometryCollection_1([
      _innerCircle_1(_self),
      _outerCircle_1(_self),
    ]);
  }, ["self"]),
], [
  ["innerCircle"],
  ["self"],
  "eyA6c2VsZiB8CgkJQ2lyY2xlKHNlbGYuY2VudGVyLCBzZWxmLmlubmVyUmFkaXVzKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _Circle_2(_center_1(_self), _innerRadius_1(_self));
  }, ["self"]),
], [
  ["innerRadius"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IFtyLCBfXSA9IHNlbGYucmFkaWk7CgkJcgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let __SplVar2 = _assertIsOfSize_2(_radii_1(_self), 2n);
    let _r = _at_2(__SplVar2, 1n);
    let __SplUnused13 = _at_2(__SplVar2, 2n);
    return _r;
  }, ["self"]),
], [
  ["outerCircle"],
  ["self"],
  "eyA6c2VsZiB8CgkJQ2lyY2xlKHNlbGYuY2VudGVyLCBzZWxmLm91dGVyUmFkaXVzKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _Circle_2(_center_1(_self), _outerRadius_1(_self));
  }, ["self"]),
], [
  ["outerRadius"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IFtfLCBiaWdSXSA9IHNlbGYucmFkaWk7CgkJYmlnUgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let __SplVar3 = _assertIsOfSize_2(_radii_1(_self), 2n);
    let __SplUnused14 = _at_2(__SplVar3, 1n);
    let _bigR = _at_2(__SplVar3, 2n);
    return _bigR;
  }, ["self"]),
], [
  ["svgFragment"],
  ["self", "options"],
  "eyA6c2VsZiA6b3B0aW9ucyB8CgkJc2VsZi5nZW9tZXRyeS5zdmdGcmFnbWVudChvcHRpb25zKQoJfQ==",
  sl.annotateFunction(function (_self, _options) {
    /* Statements */
    return _svgFragment_2(_geometry_1(_self), _options);
  }, ["self", "options"]),
]]);
_declareMethodList_3(["List"], "Annulus", [[
  ["Annulus"],
  ["center", "radii"],
  "eyA6Y2VudGVyIDpyYWRpaSB8CgkJdW5jaGVja2VkQW5udWx1cyhjZW50ZXIsIHJhZGlpKQoJfQ==",
  sl.annotateFunction(function (_center, _radii) {
    /* Statements */
    return _uncheckedAnnulus_2(_center, _radii);
  }, ["center", "radii"]),
]]);
_declareType_6(
  "AnnulusSector",
  false,
  "Annulus",
  ["@Object", "@Store", "@Equal", "@Geometry"],
  ["center", "radii", "angles"],
  "List",
);
_declareMethodList_3(["AnnulusSector"], "Annulus", [[
  ["area"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IFtyLCBiaWdSXSA9IHNlbGYucmFkaWk7CgkJbGV0IFthLCBiXSA9IHNlbGYuYW5nbGVzOwoJCSgoYiAtIGEpIC8gMikgKiAoYmlnUi5zcXVhcmUgLSByLnNxdWFyZSkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let __SplVar4 = _assertIsOfSize_2(_radii_1(_self), 2n);
    let _r = _at_2(__SplVar4, 1n);
    let _bigR = _at_2(__SplVar4, 2n);
    let __SplVar5 = _assertIsOfSize_2(_angles_1(_self), 2n);
    let _a = _at_2(__SplVar5, 1n);
    let _b = _at_2(__SplVar5, 2n);
    return _asterisk_2(
      _solidus_2(_hyphenMinus_2(_b, _a), 2n),
      _hyphenMinus_2(_square_1(_bigR), _square_1(_r)),
    );
  }, ["self"]),
], [
  ["boundingBox"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5nZW9tZXRyeS5ib3VuZGluZ0JveAoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _boundingBox_1(_geometry_1(_self));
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
  ["geometry"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGExID0gc2VsZi5pbm5lckFyYzsKCQlsZXQgYTIgPSBzZWxmLm91dGVyQXJjOwoJCWxldCBbXywgcDEsIHExXSA9IGExLnZlcnRleENvb3JkaW5hdGVzOwoJCWxldCBbXywgcDIsIHEyXSA9IGEyLnZlcnRleENvb3JkaW5hdGVzOwoJCUdlb21ldHJ5Q29sbGVjdGlvbigKCQkJW2ExLCBhMiwgTGluZShbcDEsIHAyXSksIExpbmUoW3ExLCBxMl0pXQoJCSkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _a1 = _innerArc_1(_self);
    let _a2 = _outerArc_1(_self);
    let __SplVar6 = _assertIsOfSize_2(_vertexCoordinates_1(_a1), 3n);
    let __SplUnused15 = _at_2(__SplVar6, 1n);
    let _p1 = _at_2(__SplVar6, 2n);
    let _q1 = _at_2(__SplVar6, 3n);
    let __SplVar7 = _assertIsOfSize_2(_vertexCoordinates_1(_a2), 3n);
    let __SplUnused16 = _at_2(__SplVar7, 1n);
    let _p2 = _at_2(__SplVar7, 2n);
    let _q2 = _at_2(__SplVar7, 3n);
    return _GeometryCollection_1([
      _a1,
      _a2,
      _Line_1([_p1, _p2]),
      _Line_1([_q1, _q2]),
    ]);
  }, ["self"]),
], [
  ["innerArc"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHIgPSBzZWxmLmlubmVyUmFkaXVzOwoJCUFyYyhzZWxmLmNlbnRlciwgW3IsIHJdLCBzZWxmLmFuZ2xlcykKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _r = _innerRadius_1(_self);
    return _Arc_3(_center_1(_self), [_r, _r], _angles_1(_self));
  }, ["self"]),
], [
  ["innerRadius"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IFtyLCBfXSA9IHNlbGYucmFkaWk7CgkJcgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let __SplVar8 = _assertIsOfSize_2(_radii_1(_self), 2n);
    let _r = _at_2(__SplVar8, 1n);
    let __SplUnused17 = _at_2(__SplVar8, 2n);
    return _r;
  }, ["self"]),
], [
  ["outerArc"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGJpZ1IgPSBzZWxmLm91dGVyUmFkaXVzOwoJCUFyYyhzZWxmLmNlbnRlciwgW2JpZ1IsIGJpZ1JdLCBzZWxmLmFuZ2xlcykKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _bigR = _outerRadius_1(_self);
    return _Arc_3(_center_1(_self), [_bigR, _bigR], _angles_1(_self));
  }, ["self"]),
], [
  ["outerRadius"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IFtfLCByXSA9IHNlbGYucmFkaWk7CgkJcgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let __SplVar9 = _assertIsOfSize_2(_radii_1(_self), 2n);
    let __SplUnused18 = _at_2(__SplVar9, 1n);
    let _r = _at_2(__SplVar9, 2n);
    return _r;
  }, ["self"]),
], [
  ["svgFragment"],
  ["self", "options"],
  "eyA6c2VsZiA6b3B0aW9ucyB8CgkJbGV0IHByZWNpc2lvbiA9IG9wdGlvbnNbJ3ByZWNpc2lvbiddOwoJCWxldCBbcjEsIHIyXSA9IHNlbGYucmFkaWk7CgkJbGV0IGExID0gc2VsZi5pbm5lckFyYzsKCQlsZXQgYTIgPSBzZWxmLm91dGVyQXJjOwoJCWxldCBbXywgcDEsIHExXSA9IGExLnZlcnRleENvb3JkaW5hdGVzOwoJCWxldCBbXywgcDIsIHEyXSA9IGEyLnZlcnRleENvb3JkaW5hdGVzOwoJCSc8cGF0aCBkPSJNICUsJSAlIEwgJSwlICUgWiIgLz4nLmZvcm1hdCgKCQkJWwoJCQkJcDFbMV0uZGVjaW1hbFN0cmluZ1RvU2NhbGUocHJlY2lzaW9uKSwKCQkJCXAxWzJdLmRlY2ltYWxTdHJpbmdUb1NjYWxlKHByZWNpc2lvbiksCgkJCQlzdmdBcmNUbyhyMSwgcjEsIDAsIGExLmlzTWFqb3JBcmMsIHRydWUsIHExWzFdLCBxMVsyXSwgcHJlY2lzaW9uKSwKCQkJCXEyWzFdLmRlY2ltYWxTdHJpbmdUb1NjYWxlKHByZWNpc2lvbiksCgkJCQlxMlsyXS5kZWNpbWFsU3RyaW5nVG9TY2FsZShwcmVjaXNpb24pLAoJCQkJc3ZnQXJjVG8ocjIsIHIyLCAwLCBhMi5pc01ham9yQXJjLCBmYWxzZSwgcDJbMV0sIHAyWzJdLCBwcmVjaXNpb24pCgkJCV0KCQkpCgl9",
  sl.annotateFunction(function (_self, _options) {
    /* Statements */
    let _precision = _at_2(_options, "precision");
    let __SplVar10 = _assertIsOfSize_2(_radii_1(_self), 2n);
    let _r1 = _at_2(__SplVar10, 1n);
    let _r2 = _at_2(__SplVar10, 2n);
    let _a1 = _innerArc_1(_self);
    let _a2 = _outerArc_1(_self);
    let __SplVar11 = _assertIsOfSize_2(_vertexCoordinates_1(_a1), 3n);
    let __SplUnused19 = _at_2(__SplVar11, 1n);
    let _p1 = _at_2(__SplVar11, 2n);
    let _q1 = _at_2(__SplVar11, 3n);
    let __SplVar12 = _assertIsOfSize_2(_vertexCoordinates_1(_a2), 3n);
    let __SplUnused20 = _at_2(__SplVar12, 1n);
    let _p2 = _at_2(__SplVar12, 2n);
    let _q2 = _at_2(__SplVar12, 3n);
    return _format_2('<path d="M %,% % L %,% % Z" />', [
      _decimalStringToScale_2(_at_2(_p1, 1n), _precision),
      _decimalStringToScale_2(_at_2(_p1, 2n), _precision),
      _svgArcTo_8(
        _r1,
        _r1,
        0n,
        _isMajorArc_1(_a1),
        true,
        _at_2(_q1, 1n),
        _at_2(_q1, 2n),
        _precision,
      ),
      _decimalStringToScale_2(_at_2(_q2, 1n), _precision),
      _decimalStringToScale_2(_at_2(_q2, 2n), _precision),
      _svgArcTo_8(
        _r2,
        _r2,
        0n,
        _isMajorArc_1(_a2),
        false,
        _at_2(_p2, 1n),
        _at_2(_p2, 2n),
        _precision,
      ),
    ]);
  }, ["self", "options"]),
]]);
_declareMethodList_3(["List"], "Annulus", [[
  ["AnnulusSector"],
  ["center", "radii", "angles"],
  "eyA6Y2VudGVyIDpyYWRpaSA6YW5nbGVzIHwKCQl1bmNoZWNrZWRBbm51bHVzU2VjdG9yKGNlbnRlciwgcmFkaWksIGFuZ2xlcykKCX0=",
  sl.annotateFunction(function (_center, _radii, _angles) {
    /* Statements */
    return _uncheckedAnnulusSector_3(_center, _radii, _angles);
  }, ["center", "radii", "angles"]),
]]);
