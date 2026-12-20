/*  Requires: CartesianCoordinates  */

_declareType_6(
  "PlanarCoordinates",
  false,
  "PlanarCoordinates",
  [
    "@Object",
    "@Copy",
    "@Store",
    "@Equal",
    "@Compare",
    "@At",
    "@Indices",
    "@Put",
    "@CartesianCoordinates",
  ],
  ["x", "y"],
  "@Number",
);
_declareMethodList_3(["PlanarCoordinates"], "PlanarCoordinates", [[
  ["PlanarCoordinates"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb3B5Cgl9",
  function (_self) {
    return _copy_1(_self);
  },
], [
  ["PolarCoordinates"],
  ["self"],
  "eyA6c2VsZiB8CgkJUG9sYXJDb29yZGluYXRlcygKCQkJc2VsZi5yaG8sCgkJCXNlbGYucGhpCgkJKQoJfQ==",
  function (_self) {
    return _PolarCoordinates_2(_rho_1(_self), _phi_1(_self));
  },
], [
  ["Record"],
  ["self"],
  "eyA6c2VsZiB8CgkJKHg6IHNlbGYueCwgeTogc2VsZi55KQoJfQ==",
  function (_self) {
    return _Record_1([["x", _x_1(_self)], ["y", _y_1(_self)]]);
  },
], [["abscissa"], ["self"], "eyA6c2VsZiB8CgkJc2VsZi54Cgl9", function (_self) {
  return _x_1(_self);
}], [
  ["absoluteValue", "abs"],
  ["self"],
  "eyA6c2VsZiB8CgkJUGxhbmFyQ29vcmRpbmF0ZXMoc2VsZi54LmFicywgc2VsZi55LmFicykKCX0=",
  function (_self) {
    return _PlanarCoordinates_2(_abs_1(_x_1(_self)), _abs_1(_y_1(_self)));
  },
], [
  ["adaptToNumberAndApply"],
  ["self", "aNumber", "aFunction/2"],
  "eyA6c2VsZiA6YU51bWJlciA6YUZ1bmN0aW9uLzIgfAoJCWFGdW5jdGlvbihQbGFuYXJDb29yZGluYXRlcyhhTnVtYmVyLCBhTnVtYmVyKSwgc2VsZikKCX0=",
  function (_self, _aNumber, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _aNumber, _aFunction_2",
    );

    return _aFunction_2(_PlanarCoordinates_2(_aNumber, _aNumber), _self);
  },
], [
  ["applyBinaryOperator"],
  ["self", "anObject", "aFunction/2"],
  "eyA6c2VsZiA6YW5PYmplY3QgOmFGdW5jdGlvbi8yIHwKCQlhbk9iamVjdC5pc1BsYW5hckNvb3JkaW5hdGVzLmlmIHsKCQkJUGxhbmFyQ29vcmRpbmF0ZXMoCgkJCQlhRnVuY3Rpb24oc2VsZi54LCBhbk9iamVjdC54KSwKCQkJCWFGdW5jdGlvbihzZWxmLnksIGFuT2JqZWN0LnkpCgkJCSkKCQl9IHsKCQkJYW5PYmplY3QuYWRhcHRUb1BsYW5hckNvb3JkaW5hdGVzQW5kQXBwbHkoc2VsZiwgYUZ1bmN0aW9uLzIpCgkJfQoJfQ==",
  function (_self, _anObject, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _anObject, _aFunction_2",
    );

    return _if_3(_isPlanarCoordinates_1(_anObject), function () {
      return _PlanarCoordinates_2(
        _aFunction_2(_x_1(_self), _x_1(_anObject)),
        _aFunction_2(_y_1(_self), _y_1(_anObject)),
      );
    }, function () {
      return _adaptToPlanarCoordinatesAndApply_3(
        _anObject,
        _self,
        _aFunction_2,
      );
    });
  },
], [
  ["applyUnaryOperator"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCVBsYW5hckNvb3JkaW5hdGVzKGFGdW5jdGlvbihzZWxmLngpLCBhRnVuY3Rpb24oc2VsZi55KSkKCX0=",
  function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    );

    return _PlanarCoordinates_2(
      _aFunction_1(_x_1(_self)),
      _aFunction_1(_y_1(_self)),
    );
  },
], [
  ["coordinates"],
  ["self"],
  "eyA6c2VsZiB8CgkJW3NlbGYueCwgc2VsZi55XQoJfQ==",
  function (_self) {
    return [_x_1(_self), _y_1(_self)];
  },
], [
  ["divide", "solidus"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCXNlbGYuYXBwbHlCaW5hcnlPcGVyYXRvcihhbk9iamVjdCwgZGl2aWRlLzIpCgl9",
  function (_self, _anObject) {
    return _applyBinaryOperator_3(_self, _anObject, _divide_2);
  },
], [
  ["inverse"],
  ["self", "inversionCenter", "inversionRadius"],
  "eyA6c2VsZiA6aW52ZXJzaW9uQ2VudGVyIDppbnZlcnNpb25SYWRpdXMgfAoJCWxldCB4ID0gc2VsZi54OwoJCWxldCB5ID0gc2VsZi55OwoJCWxldCB4MCA9IGludmVyc2lvbkNlbnRlci54OwoJCWxldCB5MCA9IGludmVyc2lvbkNlbnRlci55OwoJCWxldCBrID0gaW52ZXJzaW9uUmFkaXVzOwoJCVBsYW5hckNvb3JkaW5hdGVzKAoJCQl4MCArICgoay5zcXVhcmUgKiAoeCAtIHgwKSkgLyAoKHggLSB4MCkuc3F1YXJlICsgKHkgLSB5MCkuc3F1YXJlKSksCgkJCXkwICsgKChrLnNxdWFyZSAqICh5IC0geTApKSAvICgoeCAtIHgwKS5zcXVhcmUgKyAoeSAtIHkwKS5zcXVhcmUpKQoJCSkKCX0=",
  function (_self, _inversionCenter, _inversionRadius) {
    let _x = _x_1(_self);
    let _y = _y_1(_self);
    let _x0 = _x_1(_inversionCenter);
    let _y0 = _y_1(_inversionCenter);
    let _k = _inversionRadius;
    return _PlanarCoordinates_2(
      _plusSign_2(
        _x0,
        _solidus_2(
          _asterisk_2(_square_1(_k), _hyphenMinus_2(_x, _x0)),
          _plusSign_2(
            _square_1(_hyphenMinus_2(_x, _x0)),
            _square_1(_hyphenMinus_2(_y, _y0)),
          ),
        ),
      ),
      _plusSign_2(
        _y0,
        _solidus_2(
          _asterisk_2(_square_1(_k), _hyphenMinus_2(_y, _y0)),
          _plusSign_2(
            _square_1(_hyphenMinus_2(_x, _x0)),
            _square_1(_hyphenMinus_2(_y, _y0)),
          ),
        ),
      ),
    );
  },
], [
  ["maximum", "max"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCXNlbGYuYXBwbHlCaW5hcnlPcGVyYXRvcihhbk9iamVjdCwgbWF4LzIpCgl9",
  function (_self, _anObject) {
    return _applyBinaryOperator_3(_self, _anObject, _max_2);
  },
], [
  ["minimum", "min"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCXNlbGYuYXBwbHlCaW5hcnlPcGVyYXRvcihhbk9iamVjdCwgbWluLzIpCgl9",
  function (_self, _anObject) {
    return _applyBinaryOperator_3(_self, _anObject, _min_2);
  },
], [
  ["modulo", "mod", "percentSign"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCXNlbGYuYXBwbHlCaW5hcnlPcGVyYXRvcihhbk9iamVjdCwgbW9kLzIpCgl9",
  function (_self, _anObject) {
    return _applyBinaryOperator_3(_self, _anObject, _mod_2);
  },
], [
  ["negate", "hyphenMinus"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5hcHBseVVuYXJ5T3BlcmF0b3IobmVnYXRlLzEpCgl9",
  function (_self) {
    return _applyUnaryOperator_2(_self, _negate_1);
  },
], [
  ["normalize"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZiAvIHNlbGYubm9ybQoJfQ==",
  function (_self) {
    return _solidus_2(_self, _norm_1(_self));
  },
], [["ordinate"], ["self"], "eyA6c2VsZiB8CgkJc2VsZi55Cgl9", function (_self) {
  return _y_1(_self);
}], [
  ["phi"],
  ["self"],
  "eyA6c2VsZiB8CgkJYXRhbjIoc2VsZi55LCBzZWxmLngpCgl9",
  function (_self) {
    return _atan2_2(_y_1(_self), _x_1(_self));
  },
], [
  ["plus", "plusSign"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCXNlbGYuYXBwbHlCaW5hcnlPcGVyYXRvcihhbk9iamVjdCwgcGx1cy8yKQoJfQ==",
  function (_self, _anObject) {
    return _applyBinaryOperator_3(_self, _anObject, _plus_2);
  },
], [
  ["quotient", "solidusSolidus"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCXNlbGYuYXBwbHlCaW5hcnlPcGVyYXRvcihhbk9iamVjdCwgcXVvdGllbnQvMikKCX0=",
  function (_self, _anObject) {
    return _applyBinaryOperator_3(_self, _anObject, _quotient_2);
  },
], [
  ["rho"],
  ["self"],
  "eyA6c2VsZiB8CgkJKHNlbGYueC5zcXVhcmUgKyBzZWxmLnkuc3F1YXJlKS5zcXJ0Cgl9",
  function (_self) {
    return _sqrt_1(_plusSign_2(_square_1(_x_1(_self)), _square_1(_y_1(_self))));
  },
], [
  ["subtract", "hyphenMinus"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCXNlbGYuYXBwbHlCaW5hcnlPcGVyYXRvcihhbk9iamVjdCwgc3VidHJhY3QvMikKCX0=",
  function (_self, _anObject) {
    return _applyBinaryOperator_3(_self, _anObject, _subtract_2);
  },
], [
  ["swap"],
  ["self"],
  "eyA6c2VsZiB8CgkJUGxhbmFyQ29vcmRpbmF0ZXMoc2VsZi55LCBzZWxmLngpCgl9",
  function (_self) {
    return _PlanarCoordinates_2(_y_1(_self), _x_1(_self));
  },
], [
  ["swapInPlace"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IFt4LCB5XSA9IHNlbGYuY29vcmRpbmF0ZXM7CgkJc2VsZi54IDo9IHk7CgkJc2VsZi55IDo9IHg7CgkJbmlsCgl9",
  function (_self) {
    let __SplVar1 = _assertIsOfSize_2(_coordinates_1(_self), 2n);
    let _x = _at_2(__SplVar1, 1n);
    let _y = _at_2(__SplVar1, 2n);
    _xMutateInPlace_2(_self, _y);
    _yMutateInPlace_2(_self, _x);
    return null;
  },
], [
  ["times", "asterisk"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCXNlbGYuYXBwbHlCaW5hcnlPcGVyYXRvcihhbk9iamVjdCwgdGltZXMvMikKCX0=",
  function (_self, _anObject) {
    return _applyBinaryOperator_3(_self, _anObject, _times_2);
  },
], [
  ["translate"],
  ["self", "delta"],
  "eyA6c2VsZiA6ZGVsdGEgfAoJCXNlbGYgKyBkZWx0YQoJfQ==",
  function (_self, _delta) {
    return _plusSign_2(_self, _delta);
  },
]]);
_declareMethodList_3(["@Number"], "PlanarCoordinates", [[
  ["adaptToPlanarCoordinatesAndApply"],
  ["self", "operand", "aFunction/2"],
  "eyA6c2VsZiA6b3BlcmFuZCA6YUZ1bmN0aW9uLzIgfAoJCWFGdW5jdGlvbihvcGVyYW5kLCBQbGFuYXJDb29yZGluYXRlcyhzZWxmLCBzZWxmKSkKCX0=",
  function (_self, _operand, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _operand, _aFunction_2",
    );

    return _aFunction_2(_operand, _PlanarCoordinates_2(_self, _self));
  },
]]);
_declareMethodList_3(["@Number"], "PlanarCoordinates", [[
  ["PlanarCoordinates"],
  ["x", "y"],
  "eyA6eCA6eSB8CgkJeS5pc051bWJlci5pZiB7CgkJCXVuY2hlY2tlZFBsYW5hckNvb3JkaW5hdGVzKHgsIHkpCgkJfSB7CgkJCXkuYWRhcHRUb051bWJlckFuZEFwcGx5KHgsIFBsYW5hckNvb3JkaW5hdGVzLzIpCgkJfQoJfQ==",
  function (_x, _y) {
    return _if_3(_isNumber_1(_y), function () {
      return _uncheckedPlanarCoordinates_2(_x, _y);
    }, function () {
      return _adaptToNumberAndApply_3(_y, _x, _PlanarCoordinates_2);
    });
  },
]]);
_declareMethodList_3(["List"], "PlanarCoordinates", [[
  ["PlanarCoordinates"],
  ["x", "y"],
  "eyA6eCA6eSB8CgkJeS5hZGFwdFRvQ29sbGVjdGlvbkFuZEFwcGx5KHgsIFBsYW5hckNvb3JkaW5hdGVzLzIpCgl9",
  function (_x, _y) {
    return _adaptToCollectionAndApply_3(_y, _x, _PlanarCoordinates_2);
  },
], [
  ["PlanarCoordinates"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5hdFZlY3Rvck9yRWxlbWVudHdpc2UgeyA6ZWFjaCB8CgkJCWxldCBbeCwgeV0gPSBlYWNoOwoJCQluZXdQbGFuYXJDb29yZGluYXRlcygpLmluaXRpYWxpemVTbG90cyh4LCB5KQoJCX0KCX0=",
  function (_self) {
    return _atVectorOrElementwise_2(_self, function (_each) {
      let __SplVar2 = _assertIsOfSize_2(_each, 2n);
      let _x = _at_2(__SplVar2, 1n);
      let _y = _at_2(__SplVar2, 2n);
      return _initializeSlots_3(_newPlanarCoordinates_0(), _x, _y);
    });
  },
]]);
_declareMethodList_3(["Record"], "PlanarCoordinates", [[
  ["PlanarCoordinates"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0ICh4OiB4LCB5OiB5KSA9IHNlbGY7CgkJUGxhbmFyQ29vcmRpbmF0ZXMoeCwgeSkKCX0=",
  function (_self) {
    let __SplVar3 = _assertIsOfSize_2(_self, 2n);
    let _x = _at_2(__SplVar3, "x");
    let _y = _at_2(__SplVar3, "y");
    return _PlanarCoordinates_2(_x, _y);
  },
]]);
