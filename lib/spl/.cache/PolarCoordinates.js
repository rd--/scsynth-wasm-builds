_declareType_6(
  "PolarCoordinates",
  false,
  "PolarCoordinates",
  ["@Object", "@Copy", "@Store", "@Equal"],
  ["rho", "phi"],
  "@Number",
);
_declareMethodList_3(["PolarCoordinates"], "PolarCoordinates", [[
  ["List", "polarCoordinatesToList"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb29yZGluYXRlcwoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _coordinates_1(_self);
  }, ["self"]),
], [
  ["PlanarCoordinates"],
  ["self"],
  "eyA6c2VsZiB8CgkJUGxhbmFyQ29vcmRpbmF0ZXMoc2VsZi54LCBzZWxmLnkpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _PlanarCoordinates_2(_x_1(_self), _y_1(_self));
  }, ["self"]),
], [
  ["PolarCoordinates"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb3B5Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _copy_1(_self);
  }, ["self"]),
], [
  ["Record"],
  ["self"],
  "eyA6c2VsZiB8CgkJKHJobzogc2VsZi5yaG8sIHBoaTogc2VsZi5waGkpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _Record_1([["rho", _rho_1(_self)], ["phi", _phi_1(_self)]]);
  }, ["self"]),
], [
  ["coordinates"],
  ["self"],
  "eyA6c2VsZiB8CgkJW3NlbGYucmhvLCBzZWxmLnBoaV0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return [_rho_1(_self), _phi_1(_self)];
  }, ["self"]),
], [
  ["isOrigin"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5yaG8uaXNaZXJvCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _isZero_1(_rho_1(_self));
  }, ["self"]),
], [
  ["x"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5yaG8gKiBzZWxmLnBoaS5jb3MKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _asterisk_2(_rho_1(_self), _cos_1(_phi_1(_self)));
  }, ["self"]),
], [
  ["y"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5yaG8gKiBzZWxmLnBoaS5zaW4KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _asterisk_2(_rho_1(_self), _sin_1(_phi_1(_self)));
  }, ["self"]),
]]);
_declareMethodList_3(["@Number"], "PolarCoordinates", [[
  ["PolarCoordinates"],
  ["rho", "phi"],
  "eyA6cmhvIDpwaGkgfAoJCXBoaS5pc051bWJlci5pZiB7CgkJCXVuY2hlY2tlZFBvbGFyQ29vcmRpbmF0ZXMocmhvLCBwaGkpCgkJfSB7CgkJCXBoaS5hZGFwdFRvTnVtYmVyQW5kQXBwbHkocmhvLCBQb2xhckNvb3JkaW5hdGVzLzIpCgkJfQoJfQ==",
  sl.annotateFunction(function (_rho, _phi) {
    /* Statements */
    return _if_3(
      _isNumber_1(_phi),
      sl.annotateFunction(function () {
        /* Statements */
        return _uncheckedPolarCoordinates_2(_rho, _phi);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _adaptToNumberAndApply_3(_phi, _rho, _PolarCoordinates_2);
      }, []),
    );
  }, ["rho", "phi"]),
]]);
_declareMethodList_3(["List"], "PolarCoordinates", [[
  ["PolarCoordinates"],
  ["rho", "phi"],
  "eyA6cmhvIDpwaGkgfAoJCXBoaS5hZGFwdFRvQ29sbGVjdGlvbkFuZEFwcGx5KHJobywgUG9sYXJDb29yZGluYXRlcy8yKQoJfQ==",
  sl.annotateFunction(function (_rho, _phi) {
    /* Statements */
    return _adaptToCollectionAndApply_3(_phi, _rho, _PolarCoordinates_2);
  }, ["rho", "phi"]),
], [
  ["PolarCoordinates"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5hdFZlY3Rvck9yRWxlbWVudHdpc2UgeyA6ZWFjaCB8CgkJCWxldCBbcmhvLCBwaGldID0gZWFjaDsKCQkJUG9sYXJDb29yZGluYXRlcyhyaG8sIHBoaSkKCQl9Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _atVectorOrElementwise_2(
      _self,
      sl.annotateFunction(function (_each) {
        /* Statements */
        let __SplVar1 = _assertIsOfSize_2(_each, 2n);
        let _rho = _at_2(__SplVar1, 1n);
        let _phi = _at_2(__SplVar1, 2n);
        return _PolarCoordinates_2(_rho, _phi);
      }, ["each"]),
    );
  }, ["self"]),
]]);
_declareMethodList_3(["List"], "PolarCoordinates", [[
  ["fromPolarCoordinates"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5hdFZlY3Rvck9yRWxlbWVudHdpc2UgeyA6diB8CgkJCWxldCBbcmhvLCBwaGldID0gdjsKCQkJW3JobyAqIHBoaS5jb3MsIHJobyAqIHBoaS5zaW5dCgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _atVectorOrElementwise_2(
      _self,
      sl.annotateFunction(function (_v) {
        /* Statements */
        let __SplVar2 = _assertIsOfSize_2(_v, 2n);
        let _rho = _at_2(__SplVar2, 1n);
        let _phi = _at_2(__SplVar2, 2n);
        return [
          _asterisk_2(_rho, _cos_1(_phi)),
          _asterisk_2(_rho, _sin_1(_phi)),
        ];
      }, ["v"]),
    );
  }, ["self"]),
], [
  ["toPolarCoordinates"],
  ["self", "rule"],
  "eyA6c2VsZiA6cnVsZSB8CgkJcnVsZS5jYXNlT2YoCgkJCVsKCQkJCSdTaWduZWQnIC0+IHsgc2VsZi50b1BvbGFyQ29vcmRpbmF0ZXMgfSwKCQkJCSdVbnNpZ25lZCcgLT4gewoJCQkJCXNlbGYuYXRWZWN0b3JPckVsZW1lbnR3aXNlIHsgOnYgfAoJCQkJCQlsZXQgW3gsIHldID0gdjsKCQkJCQkJWyh4LnNxdWFyZSArIHkuc3F1YXJlKS5zcXJ0LCBhdGFuMih5LCB4KSAlIDIucGldCgkJCQkJfQoJCQkJfQoJCQldCgkJKQoJfQ==",
  sl.annotateFunction(function (_self, _rule) {
    /* Statements */
    return _caseOf_2(_rule, [
      _hyphenMinusGreaterThanSign_2(
        "Signed",
        sl.annotateFunction(function () {
          /* Statements */
          return _toPolarCoordinates_1(_self);
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        "Unsigned",
        sl.annotateFunction(function () {
          /* Statements */
          return _atVectorOrElementwise_2(
            _self,
            sl.annotateFunction(function (_v) {
              /* Statements */
              let __SplVar3 = _assertIsOfSize_2(_v, 2n);
              let _x = _at_2(__SplVar3, 1n);
              let _y = _at_2(__SplVar3, 2n);
              return [
                _sqrt_1(_plusSign_2(_square_1(_x), _square_1(_y))),
                _percentSign_2(_atan2_2(_y, _x), _pi_1(2n)),
              ];
            }, ["v"]),
          );
        }, []),
      ),
    ]);
  }, ["self", "rule"]),
], [
  ["toPolarCoordinates"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5hdFZlY3Rvck9yRWxlbWVudHdpc2UgeyA6diB8CgkJCWxldCBbeCwgeV0gPSB2OwoJCQlbKHguc3F1YXJlICsgeS5zcXVhcmUpLnNxcnQsIGF0YW4yKHksIHgpXQoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _atVectorOrElementwise_2(
      _self,
      sl.annotateFunction(function (_v) {
        /* Statements */
        let __SplVar4 = _assertIsOfSize_2(_v, 2n);
        let _x = _at_2(__SplVar4, 1n);
        let _y = _at_2(__SplVar4, 2n);
        return [
          _sqrt_1(_plusSign_2(_square_1(_x), _square_1(_y))),
          _atan2_2(_y, _x),
        ];
      }, ["v"]),
    );
  }, ["self"]),
]]);
_declareMethodList_3(["Record"], "PolarCoordinates", [[
  ["PolarCoordinates"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IChyaG86IHJobywgcGhpOiBwaGkpID0gc2VsZjsKCQlQb2xhckNvb3JkaW5hdGVzKHJobywgcGhpKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let __SplVar5 = _assertIsOfSize_2(_self, 2n);
    let _rho = _at_2(__SplVar5, "rho");
    let _phi = _at_2(__SplVar5, "phi");
    return _PolarCoordinates_2(_rho, _phi);
  }, ["self"]),
]]);
