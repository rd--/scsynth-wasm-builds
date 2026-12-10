/*  Requires: CartesianCoordinates  */

_declareType_6(
  "SphericalCoordinates",
  false,
  "SphericalCoordinates",
  ["@Object", "@Store", "@Equal"],
  ["coordinates"],
  "List",
);
_declareMethodList_3(["SphericalCoordinates"], "SphericalCoordinates", [[
  ["CartesianCoordinates"],
  ["self"],
  "eyA6c2VsZiB8CgkJQ2FydGVzaWFuQ29vcmRpbmF0ZXMoCgkJCXNlbGYuY29vcmRpbmF0ZXMuZnJvbVNwaGVyaWNhbENvb3JkaW5hdGVzCgkJKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _CartesianCoordinates_1(
      _fromSphericalCoordinates_1(_coordinates_1(_self)),
    );
  }, ["self"]),
], [
  ["Record"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IFtyaG8sIHRoZXRhLCBwaGldID0gc2VsZi5jb29yZGluYXRlczsKCQkocmhvOiByaG8sIHRoZXRhOiB0aGV0YSwgcGhpOiBwaGkpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let __SplVar1 = _assertIsOfSize_2(_coordinates_1(_self), 3n);
    let _rho = _at_2(__SplVar1, 1n);
    let _theta = _at_2(__SplVar1, 2n);
    let _phi = _at_2(__SplVar1, 3n);
    return _Record_1([["rho", _rho], ["theta", _theta], ["phi", _phi]]);
  }, ["self"]),
], [
  ["SphericalCoordinates"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _self;
  }, ["self"]),
], [
  ["elevation"],
  ["self"],
  "eyA6c2VsZiB8CgkJKHNlbGYucGhpIC0gMC41LnBpKS5uZWdhdGUKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _negate_1(_hyphenMinus_2(_phi_1(_self), _pi_1(0.5)));
  }, ["self"]),
], [
  ["phi", "inclination"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb29yZGluYXRlc1szXQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _at_2(_coordinates_1(_self), 3n);
  }, ["self"]),
], [
  ["rho", "radius"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb29yZGluYXRlc1sxXQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _at_2(_coordinates_1(_self), 1n);
  }, ["self"]),
], [
  ["theta", "azimuth"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb29yZGluYXRlc1syXQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _at_2(_coordinates_1(_self), 2n);
  }, ["self"]),
], [
  ["x"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IFtyLCB0aGV0YSwgcGhpXSA9IHNlbGYuY29vcmRpbmF0ZXM7CgkJciAqIHRoZXRhLmNvcyAqIHBoaS5zaW4KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let __SplVar2 = _assertIsOfSize_2(_coordinates_1(_self), 3n);
    let _r = _at_2(__SplVar2, 1n);
    let _theta = _at_2(__SplVar2, 2n);
    let _phi = _at_2(__SplVar2, 3n);
    return _asterisk_2(_asterisk_2(_r, _cos_1(_theta)), _sin_1(_phi));
  }, ["self"]),
], [
  ["y"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IFtyLCB0aGV0YSwgcGhpXSA9IHNlbGYuY29vcmRpbmF0ZXM7CgkJciAqIHRoZXRhLnNpbiAqIHBoaS5zaW4KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let __SplVar3 = _assertIsOfSize_2(_coordinates_1(_self), 3n);
    let _r = _at_2(__SplVar3, 1n);
    let _theta = _at_2(__SplVar3, 2n);
    let _phi = _at_2(__SplVar3, 3n);
    return _asterisk_2(_asterisk_2(_r, _sin_1(_theta)), _sin_1(_phi));
  }, ["self"]),
], [
  ["z"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IFtyLCB0aGV0YSwgcGhpXSA9IHNlbGYuY29vcmRpbmF0ZXM7CgkJciAqIHBoaS5jb3MKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let __SplVar4 = _assertIsOfSize_2(_coordinates_1(_self), 3n);
    let _r = _at_2(__SplVar4, 1n);
    let _theta = _at_2(__SplVar4, 2n);
    let _phi = _at_2(__SplVar4, 3n);
    return _asterisk_2(_r, _cos_1(_phi));
  }, ["self"]),
]]);
_declareMethodList_3(["List"], "SphericalCoordinates", [[
  ["IsoSphericalCoordinates"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IFtyLCB0aGV0YSwgcGhpXSA9IHNlbGY7CgkJU3BoZXJpY2FsQ29vcmRpbmF0ZXMoW3IsIHBoaSwgdGhldGFdKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let __SplVar5 = _assertIsOfSize_2(_self, 3n);
    let _r = _at_2(__SplVar5, 1n);
    let _theta = _at_2(__SplVar5, 2n);
    let _phi = _at_2(__SplVar5, 3n);
    return _SphericalCoordinates_1([_r, _phi, _theta]);
  }, ["self"]),
], [
  ["SphericalCoordinates"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IFtyLCB0aGV0YSwgcGhpXSA9IHNlbGY7CgkJdW5jaGVja2VkU3BoZXJpY2FsQ29vcmRpbmF0ZXMoW3IsIHRoZXRhLCBwaGldKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let __SplVar6 = _assertIsOfSize_2(_self, 3n);
    let _r = _at_2(__SplVar6, 1n);
    let _theta = _at_2(__SplVar6, 2n);
    let _phi = _at_2(__SplVar6, 3n);
    return _uncheckedSphericalCoordinates_1([_r, _theta, _phi]);
  }, ["self"]),
]]);
_declareMethodList_3(["List"], "SphericalCoordinates", [[
  ["fromSphericalCoordinates"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc1ZlY3Rvci5pZiB7CgkJCWxldCBbciwgdGhldGEsIHBoaV0gPSBzZWxmOwoJCQlbCgkJCQlyICogdGhldGEuY29zICogcGhpLnNpbiwKCQkJCXIgKiB0aGV0YS5zaW4gKiBwaGkuc2luLAoJCQkJciAqIHBoaS5jb3MKCQkJXQoJCX0gewoJCQlzZWxmLmNvbGxlY3QoZnJvbVNwaGVyaWNhbENvb3JkaW5hdGVzLzEpCgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isVector_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        let __SplVar7 = _assertIsOfSize_2(_self, 3n);
        let _r = _at_2(__SplVar7, 1n);
        let _theta = _at_2(__SplVar7, 2n);
        let _phi = _at_2(__SplVar7, 3n);
        return [
          _asterisk_2(_asterisk_2(_r, _cos_1(_theta)), _sin_1(_phi)),
          _asterisk_2(_asterisk_2(_r, _sin_1(_theta)), _sin_1(_phi)),
          _asterisk_2(_r, _cos_1(_phi)),
        ];
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _collect_2(_self, _fromSphericalCoordinates_1);
      }, []),
    );
  }, ["self"]),
], [
  ["toSphericalCoordinates"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc1ZlY3Rvci5pZiB7CgkJCWxldCBbeCwgeSwgel0gPSBzZWxmOwoJCQlbCgkJCQkoeC5zcXVhcmUgKyB5LnNxdWFyZSArIHouc3F1YXJlKS5zcXJ0LAoJCQkJeS5hdGFuMih4KSwKCQkJCSh4LnNxdWFyZSArIHkuc3F1YXJlKS5zcXJ0LmF0YW4yKHopCgkJCV0KCQl9IHsKCQkJc2VsZi5jb2xsZWN0KHRvU3BoZXJpY2FsQ29vcmRpbmF0ZXMvMSkKCQl9Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isVector_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        let __SplVar8 = _assertIsOfSize_2(_self, 3n);
        let _x = _at_2(__SplVar8, 1n);
        let _y = _at_2(__SplVar8, 2n);
        let _z = _at_2(__SplVar8, 3n);
        return [
          _sqrt_1(
            _plusSign_2(
              _plusSign_2(_square_1(_x), _square_1(_y)),
              _square_1(_z),
            ),
          ),
          _atan2_2(_y, _x),
          _atan2_2(_sqrt_1(_plusSign_2(_square_1(_x), _square_1(_y))), _z),
        ];
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _collect_2(_self, _toSphericalCoordinates_1);
      }, []),
    );
  }, ["self"]),
]]);
_declareMethodList_3(["Record"], "SphericalCoordinates", [[
  ["SphericalCoordinates"],
  ["self"],
  "eyA6c2VsZiB8CgkJU3BoZXJpY2FsQ29vcmRpbmF0ZXNbCgkJCXNlbGZbJ3JobyddLAoJCQlzZWxmWyd0aGV0YSddLAoJCQlzZWxmWydwaGknXQoJCV0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _SphericalCoordinates_1([
      _at_2(_self, "rho"),
      _at_2(_self, "theta"),
      _at_2(_self, "phi"),
    ]);
  }, ["self"]),
]]);
_declareMethodList_3(["CartesianCoordinates"], "SphericalCoordinates", [[
  ["SphericalCoordinates"],
  ["self"],
  "eyA6c2VsZiB8CgkJU3BoZXJpY2FsQ29vcmRpbmF0ZXMoCgkJCXNlbGYuY29vcmRpbmF0ZXMudG9TcGhlcmljYWxDb29yZGluYXRlcwoJCSkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _SphericalCoordinates_1(
      _toSphericalCoordinates_1(_coordinates_1(_self)),
    );
  }, ["self"]),
], [
  ["azimuth"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi50aGV0YQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _theta_1(_self);
  }, ["self"]),
], [
  ["inclination"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5waGkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _phi_1(_self);
  }, ["self"]),
], [
  ["phi"],
  ["self"],
  "eyA6c2VsZiB8CgkJKHNlbGYueC5zcXVhcmUgKyBzZWxmLnkuc3F1YXJlKS5zcXJ0LmF0YW4yKHNlbGYueikKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _atan2_2(
      _sqrt_1(_plusSign_2(_square_1(_x_1(_self)), _square_1(_y_1(_self)))),
      _z_1(_self),
    );
  }, ["self"]),
], [
  ["radius"],
  ["self"],
  "eyA6c2VsZiB8CgkJKHNlbGYueC5zcXVhcmUgKyBzZWxmLnkuc3F1YXJlICsgc2VsZi56LnNxdWFyZSkuc3FydAoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _sqrt_1(
      _plusSign_2(
        _plusSign_2(_square_1(_x_1(_self)), _square_1(_y_1(_self))),
        _square_1(_z_1(_self)),
      ),
    );
  }, ["self"]),
], [
  ["rho"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5yYWRpdXMKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _radius_1(_self);
  }, ["self"]),
], [
  ["theta"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi55LmF0YW4yKHNlbGYueCkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _atan2_2(_y_1(_self), _x_1(_self));
  }, ["self"]),
]]);
_declareMethodList_3(["List"], "SphericalCoordinates", [[
  ["sphericalDistance"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJbGV0IFt0aGV0YTEsIHBoaTFdID0gc2VsZjsKCQlsZXQgW3RoZXRhMiwgcGhpMl0gPSBvcGVyYW5kOwoJCSgocGhpMS5jb3MgKiBwaGkyLmNvcykgKyAoKHRoZXRhMSAtIHRoZXRhMikuY29zICogcGhpMS5zaW4gKiBwaGkyLnNpbikpLmFyY0NvcwoJfQ==",
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    let __SplVar9 = _assertIsOfSize_2(_self, 2n);
    let _theta1 = _at_2(__SplVar9, 1n);
    let _phi1 = _at_2(__SplVar9, 2n);
    let __SplVar10 = _assertIsOfSize_2(_operand, 2n);
    let _theta2 = _at_2(__SplVar10, 1n);
    let _phi2 = _at_2(__SplVar10, 2n);
    return _arcCos_1(
      _plusSign_2(
        _asterisk_2(_cos_1(_phi1), _cos_1(_phi2)),
        _asterisk_2(
          _asterisk_2(_cos_1(_hyphenMinus_2(_theta1, _theta2)), _sin_1(_phi1)),
          _sin_1(_phi2),
        ),
      ),
    );
  }, ["self", "operand"]),
]]);
