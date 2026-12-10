_declareType_6(
  "StadiumShape",
  false,
  "StadiumShape",
  ["@Object", "@Equal", "@Geometry"],
  ["c", "r"],
  "List",
);
_declareMethodList_3(["StadiumShape"], "StadiumShape", [[
  ["a"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IFtwLCBxXSA9IHNlbGYuYzsKCQlsZXQgW3IsIF9dID0gKHEgLSBwKS50b1BvbGFyQ29vcmRpbmF0ZXM7CgkJcgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let __SplVar1 = _assertIsOfSize_2(_c_1(_self), 2n);
    let _p = _at_2(__SplVar1, 1n);
    let _q = _at_2(__SplVar1, 2n);
    let __SplVar2 = _assertIsOfSize_2(
      _toPolarCoordinates_1(_hyphenMinus_2(_q, _p)),
      2n,
    );
    let _r = _at_2(__SplVar2, 1n);
    let __SplUnused9 = _at_2(__SplVar2, 2n);
    return _r;
  }, ["self"]),
], [
  ["area"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHIgPSBzZWxmLnI7CgkJbGV0IGEgPSBzZWxmLmE7CgkJKDEucGkgKiByLnNxdWFyZSkgKyAoMiAqIHIgKiBhKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _r = _r_1(_self);
    let _a = _a_1(_self);
    return _plusSign_2(
      _asterisk_2(_pi_1(1n), _square_1(_r)),
      _asterisk_2(_asterisk_2(2n, _r), _a),
    );
  }, ["self"]),
], [
  ["boundingBox"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IFtwLCBxXSA9IHNlbGYuYzsKCQlsZXQgciA9IHNlbGYucjsKCQlsZXQgdyA9IChyLnNxdWFyZSAqIDIpLnNxcnQ7CgkJbGV0IHRoZXRhID0gc2VsZi50aGV0YTsKCQlsZXQgYSA9IHAgKyBbdywgdGhldGEgLSAzLzQucGldLmZyb21Qb2xhckNvb3JkaW5hdGVzOwoJCWxldCBiID0gcSArIFt3LCB0aGV0YSAtIDEvNC5waV0uZnJvbVBvbGFyQ29vcmRpbmF0ZXM7CgkJbGV0IGMgPSBxICsgW3csIHRoZXRhICsgMS80LnBpXS5mcm9tUG9sYXJDb29yZGluYXRlczsKCQlsZXQgZCA9IHAgKyBbdywgdGhldGEgKyAzLzQucGldLmZyb21Qb2xhckNvb3JkaW5hdGVzOwoJCVthLCBiLCBjLCBkXS5Qb2x5Z29uLmJvdW5kaW5nQm94Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let __SplVar3 = _assertIsOfSize_2(_c_1(_self), 2n);
    let _p = _at_2(__SplVar3, 1n);
    let _q = _at_2(__SplVar3, 2n);
    let _r = _r_1(_self);
    let _w = _sqrt_1(_asterisk_2(_square_1(_r), 2n));
    let _theta = _theta_1(_self);
    let _a = _plusSign_2(
      _p,
      _fromPolarCoordinates_1([
        _w,
        _hyphenMinus_2(_theta, _pi_1(_Fraction_2(3n, 4n))),
      ]),
    );
    let _b = _plusSign_2(
      _q,
      _fromPolarCoordinates_1([
        _w,
        _hyphenMinus_2(_theta, _pi_1(_Fraction_2(1n, 4n))),
      ]),
    );
    let _c = _plusSign_2(
      _q,
      _fromPolarCoordinates_1([
        _w,
        _plusSign_2(_theta, _pi_1(_Fraction_2(1n, 4n))),
      ]),
    );
    let _d = _plusSign_2(
      _p,
      _fromPolarCoordinates_1([
        _w,
        _plusSign_2(_theta, _pi_1(_Fraction_2(3n, 4n))),
      ]),
    );
    return _boundingBox_1(_Polygon_1([_a, _b, _c, _d]));
  }, ["self"]),
], [
  ["embeddingDimension"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IFtwLCBxXSA9IHNlbGYuYzsKCQlwLnNpemUKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let __SplVar4 = _assertIsOfSize_2(_c_1(_self), 2n);
    let _p = _at_2(__SplVar4, 1n);
    let _q = _at_2(__SplVar4, 2n);
    return _size_1(_p);
  }, ["self"]),
], [
  ["svgFragment"],
  ["self", "options"],
  "eyA6c2VsZiA6b3B0aW9ucyB8CgkJbGV0IHIgPSBzZWxmLnI7CgkJbGV0IFthLCBiLCBjLCBkXSA9IHNlbGYudmVydGV4Q29vcmRpbmF0ZXM7CgkJbGV0IHByZWNpc2lvbiA9IG9wdGlvbnNbJ3ByZWNpc2lvbiddOwoJCSc8cGF0aCBkPSJNICUsJSBMICUsJSAlIEwgJSwlICUiIC8+Jy5mb3JtYXQoCgkJCVsKCQkJCWFbMV0sIGFbMl0sCgkJCQliWzFdLCBiWzJdLAoJCQkJc3ZnQXJjVG8ociwgciwgMCwgZmFsc2UsIHRydWUsIGNbMV0sIGNbMl0sIHByZWNpc2lvbiksCgkJCQlkWzFdLCBkWzJdLAoJCQkJc3ZnQXJjVG8ociwgciwgMCwgZmFsc2UsIHRydWUsIGFbMV0sIGFbMl0sIHByZWNpc2lvbikKCQkJXQoJCSkKCX0=",
  sl.annotateFunction(function (_self, _options) {
    /* Statements */
    let _r = _r_1(_self);
    let __SplVar5 = _assertIsOfSize_2(_vertexCoordinates_1(_self), 4n);
    let _a = _at_2(__SplVar5, 1n);
    let _b = _at_2(__SplVar5, 2n);
    let _c = _at_2(__SplVar5, 3n);
    let _d = _at_2(__SplVar5, 4n);
    let _precision = _at_2(_options, "precision");
    return _format_2('<path d="M %,% L %,% % L %,% %" />', [
      _at_2(_a, 1n),
      _at_2(_a, 2n),
      _at_2(_b, 1n),
      _at_2(_b, 2n),
      _svgArcTo_8(
        _r,
        _r,
        0n,
        false,
        true,
        _at_2(_c, 1n),
        _at_2(_c, 2n),
        _precision,
      ),
      _at_2(_d, 1n),
      _at_2(_d, 2n),
      _svgArcTo_8(
        _r,
        _r,
        0n,
        false,
        true,
        _at_2(_a, 1n),
        _at_2(_a, 2n),
        _precision,
      ),
    ]);
  }, ["self", "options"]),
], [
  ["theta"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IFtwLCBxXSA9IHNlbGYuYzsKCQlsZXQgW18sIHRoZXRhXSA9IChxIC0gcCkudG9Qb2xhckNvb3JkaW5hdGVzOwoJCXRoZXRhCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let __SplVar6 = _assertIsOfSize_2(_c_1(_self), 2n);
    let _p = _at_2(__SplVar6, 1n);
    let _q = _at_2(__SplVar6, 2n);
    let __SplVar7 = _assertIsOfSize_2(
      _toPolarCoordinates_1(_hyphenMinus_2(_q, _p)),
      2n,
    );
    let __SplUnused10 = _at_2(__SplVar7, 1n);
    let _theta = _at_2(__SplVar7, 2n);
    return _theta;
  }, ["self"]),
], [
  ["vertexCoordinates"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IFtwLCBxXSA9IHNlbGYuYzsKCQlsZXQgciA9IHNlbGYucjsKCQlsZXQgdGhldGEgPSBzZWxmLnRoZXRhOwoJCWxldCBhID0gcCArIFtyLCB0aGV0YSAtIDEvMi5waV0uZnJvbVBvbGFyQ29vcmRpbmF0ZXM7CgkJbGV0IGIgPSBxICsgW3IsIHRoZXRhIC0gMS8yLnBpXS5mcm9tUG9sYXJDb29yZGluYXRlczsKCQlsZXQgYyA9IHEgKyBbciwgdGhldGEgKyAxLzIucGldLmZyb21Qb2xhckNvb3JkaW5hdGVzOwoJCWxldCBkID0gcCArIFtyLCB0aGV0YSArIDEvMi5waV0uZnJvbVBvbGFyQ29vcmRpbmF0ZXM7CgkJW2EsIGIsIGMsIGRdCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let __SplVar8 = _assertIsOfSize_2(_c_1(_self), 2n);
    let _p = _at_2(__SplVar8, 1n);
    let _q = _at_2(__SplVar8, 2n);
    let _r = _r_1(_self);
    let _theta = _theta_1(_self);
    let _a = _plusSign_2(
      _p,
      _fromPolarCoordinates_1([
        _r,
        _hyphenMinus_2(_theta, _pi_1(_Fraction_2(1n, 2n))),
      ]),
    );
    let _b = _plusSign_2(
      _q,
      _fromPolarCoordinates_1([
        _r,
        _hyphenMinus_2(_theta, _pi_1(_Fraction_2(1n, 2n))),
      ]),
    );
    let _c = _plusSign_2(
      _q,
      _fromPolarCoordinates_1([
        _r,
        _plusSign_2(_theta, _pi_1(_Fraction_2(1n, 2n))),
      ]),
    );
    let _d = _plusSign_2(
      _p,
      _fromPolarCoordinates_1([
        _r,
        _plusSign_2(_theta, _pi_1(_Fraction_2(1n, 2n))),
      ]),
    );
    return [_a, _b, _c, _d];
  }, ["self"]),
]]);
_declareMethodList_3(["List"], "StadiumShape", [[
  ["StadiumShape"],
  ["c", "r"],
  "eyA6YyA6ciB8CgkJdW5jaGVja2VkU3RhZGl1bVNoYXBlKGMsIHIpCgl9",
  sl.annotateFunction(function (_c, _r) {
    /* Statements */
    return _uncheckedStadiumShape_2(_c, _r);
  }, ["c", "r"]),
]]);
