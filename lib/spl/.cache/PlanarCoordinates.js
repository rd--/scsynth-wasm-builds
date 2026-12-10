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
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _copy_1(_self);
  }, ["self"]),
], [
  ["PolarCoordinates"],
  ["self"],
  "eyA6c2VsZiB8CgkJUG9sYXJDb29yZGluYXRlcygKCQkJc2VsZi5yaG8sCgkJCXNlbGYucGhpCgkJKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _PolarCoordinates_2(_rho_1(_self), _phi_1(_self));
  }, ["self"]),
], [
  ["Record"],
  ["self"],
  "eyA6c2VsZiB8CgkJKHg6IHNlbGYueCwgeTogc2VsZi55KQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _Record_1([["x", _x_1(_self)], ["y", _y_1(_self)]]);
  }, ["self"]),
], [
  ["abscissa"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi54Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _x_1(_self);
  }, ["self"]),
], [
  ["absoluteValue", "abs"],
  ["self"],
  "eyA6c2VsZiB8CgkJUGxhbmFyQ29vcmRpbmF0ZXMoc2VsZi54LmFicywgc2VsZi55LmFicykKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _PlanarCoordinates_2(_abs_1(_x_1(_self)), _abs_1(_y_1(_self)));
  }, ["self"]),
], [
  ["adaptToNumberAndApply"],
  ["self", "aNumber", "aFunction/2"],
  "eyA6c2VsZiA6YU51bWJlciA6YUZ1bmN0aW9uLzIgfAoJCWFGdW5jdGlvbihQbGFuYXJDb29yZGluYXRlcyhhTnVtYmVyLCBhTnVtYmVyKSwgc2VsZikKCX0=",
  sl.annotateFunction(function (_self, _aNumber, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _aNumber, _aFunction_2",
    ); /* Statements */
    return _aFunction_2(_PlanarCoordinates_2(_aNumber, _aNumber), _self);
  }, ["self", "aNumber", "aFunction/2"]),
], [
  ["applyBinaryOperator"],
  ["self", "anObject", "aFunction/2"],
  "eyA6c2VsZiA6YW5PYmplY3QgOmFGdW5jdGlvbi8yIHwKCQlhbk9iamVjdC5pc1BsYW5hckNvb3JkaW5hdGVzLmlmIHsKCQkJUGxhbmFyQ29vcmRpbmF0ZXMoCgkJCQlhRnVuY3Rpb24oc2VsZi54LCBhbk9iamVjdC54KSwKCQkJCWFGdW5jdGlvbihzZWxmLnksIGFuT2JqZWN0LnkpCgkJCSkKCQl9IHsKCQkJYW5PYmplY3QuYWRhcHRUb1BsYW5hckNvb3JkaW5hdGVzQW5kQXBwbHkoc2VsZiwgYUZ1bmN0aW9uLzIpCgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _anObject, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _anObject, _aFunction_2",
    ); /* Statements */
    return _if_3(
      _isPlanarCoordinates_1(_anObject),
      sl.annotateFunction(function () {
        /* Statements */
        return _PlanarCoordinates_2(
          _aFunction_2(_x_1(_self), _x_1(_anObject)),
          _aFunction_2(_y_1(_self), _y_1(_anObject)),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _adaptToPlanarCoordinatesAndApply_3(
          _anObject,
          _self,
          _aFunction_2,
        );
      }, []),
    );
  }, ["self", "anObject", "aFunction/2"]),
], [
  ["applyUnaryOperator"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCVBsYW5hckNvb3JkaW5hdGVzKGFGdW5jdGlvbihzZWxmLngpLCBhRnVuY3Rpb24oc2VsZi55KSkKCX0=",
  sl.annotateFunction(function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    ); /* Statements */
    return _PlanarCoordinates_2(
      _aFunction_1(_x_1(_self)),
      _aFunction_1(_y_1(_self)),
    );
  }, ["self", "aFunction/1"]),
], [
  ["coordinates"],
  ["self"],
  "eyA6c2VsZiB8CgkJW3NlbGYueCwgc2VsZi55XQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return [_x_1(_self), _y_1(_self)];
  }, ["self"]),
], [
  ["divide", "solidus"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCXNlbGYuYXBwbHlCaW5hcnlPcGVyYXRvcihhbk9iamVjdCwgZGl2aWRlLzIpCgl9",
  sl.annotateFunction(function (_self, _anObject) {
    /* Statements */
    return _applyBinaryOperator_3(_self, _anObject, _divide_2);
  }, ["self", "anObject"]),
], [
  ["inverse"],
  ["self", "inversionCenter", "inversionRadius"],
  "eyA6c2VsZiA6aW52ZXJzaW9uQ2VudGVyIDppbnZlcnNpb25SYWRpdXMgfAoJCWxldCB4ID0gc2VsZi54OwoJCWxldCB5ID0gc2VsZi55OwoJCWxldCB4MCA9IGludmVyc2lvbkNlbnRlci54OwoJCWxldCB5MCA9IGludmVyc2lvbkNlbnRlci55OwoJCWxldCBrID0gaW52ZXJzaW9uUmFkaXVzOwoJCVBsYW5hckNvb3JkaW5hdGVzKAoJCQl4MCArICgoay5zcXVhcmUgKiAoeCAtIHgwKSkgLyAoKHggLSB4MCkuc3F1YXJlICsgKHkgLSB5MCkuc3F1YXJlKSksCgkJCXkwICsgKChrLnNxdWFyZSAqICh5IC0geTApKSAvICgoeCAtIHgwKS5zcXVhcmUgKyAoeSAtIHkwKS5zcXVhcmUpKQoJCSkKCX0=",
  sl.annotateFunction(function (_self, _inversionCenter, _inversionRadius) {
    /* Statements */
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
  }, ["self", "inversionCenter", "inversionRadius"]),
], [
  ["maximum", "max"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCXNlbGYuYXBwbHlCaW5hcnlPcGVyYXRvcihhbk9iamVjdCwgbWF4LzIpCgl9",
  sl.annotateFunction(function (_self, _anObject) {
    /* Statements */
    return _applyBinaryOperator_3(_self, _anObject, _max_2);
  }, ["self", "anObject"]),
], [
  ["minimum", "min"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCXNlbGYuYXBwbHlCaW5hcnlPcGVyYXRvcihhbk9iamVjdCwgbWluLzIpCgl9",
  sl.annotateFunction(function (_self, _anObject) {
    /* Statements */
    return _applyBinaryOperator_3(_self, _anObject, _min_2);
  }, ["self", "anObject"]),
], [
  ["mod", "percentSign"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCXNlbGYuYXBwbHlCaW5hcnlPcGVyYXRvcihhbk9iamVjdCwgbW9kLzIpCgl9",
  sl.annotateFunction(function (_self, _anObject) {
    /* Statements */
    return _applyBinaryOperator_3(_self, _anObject, _mod_2);
  }, ["self", "anObject"]),
], [
  ["negate", "hyphenMinus"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5hcHBseVVuYXJ5T3BlcmF0b3IobmVnYXRlLzEpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _applyUnaryOperator_2(_self, _negate_1);
  }, ["self"]),
], [
  ["normalize"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZiAvIHNlbGYubm9ybQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _solidus_2(_self, _norm_1(_self));
  }, ["self"]),
], [
  ["ordinate"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi55Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _y_1(_self);
  }, ["self"]),
], [
  ["phi"],
  ["self"],
  "eyA6c2VsZiB8CgkJYXRhbjIoc2VsZi55LCBzZWxmLngpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _atan2_2(_y_1(_self), _x_1(_self));
  }, ["self"]),
], [
  ["plus", "plusSign"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCXNlbGYuYXBwbHlCaW5hcnlPcGVyYXRvcihhbk9iamVjdCwgcGx1cy8yKQoJfQ==",
  sl.annotateFunction(function (_self, _anObject) {
    /* Statements */
    return _applyBinaryOperator_3(_self, _anObject, _plus_2);
  }, ["self", "anObject"]),
], [
  ["quotient", "solidusSolidus"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCXNlbGYuYXBwbHlCaW5hcnlPcGVyYXRvcihhbk9iamVjdCwgcXVvdGllbnQvMikKCX0=",
  sl.annotateFunction(function (_self, _anObject) {
    /* Statements */
    return _applyBinaryOperator_3(_self, _anObject, _quotient_2);
  }, ["self", "anObject"]),
], [
  ["rho"],
  ["self"],
  "eyA6c2VsZiB8CgkJKHNlbGYueC5zcXVhcmUgKyBzZWxmLnkuc3F1YXJlKS5zcXJ0Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _sqrt_1(_plusSign_2(_square_1(_x_1(_self)), _square_1(_y_1(_self))));
  }, ["self"]),
], [
  ["subtract", "hyphenMinus"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCXNlbGYuYXBwbHlCaW5hcnlPcGVyYXRvcihhbk9iamVjdCwgc3VidHJhY3QvMikKCX0=",
  sl.annotateFunction(function (_self, _anObject) {
    /* Statements */
    return _applyBinaryOperator_3(_self, _anObject, _subtract_2);
  }, ["self", "anObject"]),
], [
  ["swap"],
  ["self"],
  "eyA6c2VsZiB8CgkJUGxhbmFyQ29vcmRpbmF0ZXMoc2VsZi55LCBzZWxmLngpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _PlanarCoordinates_2(_y_1(_self), _x_1(_self));
  }, ["self"]),
], [
  ["swapInPlace"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IFt4LCB5XSA9IHNlbGYuY29vcmRpbmF0ZXM7CgkJc2VsZi54IDo9IHk7CgkJc2VsZi55IDo9IHg7CgkJbmlsCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let __SplVar1 = _assertIsOfSize_2(_coordinates_1(_self), 2n);
    let _x = _at_2(__SplVar1, 1n);
    let _y = _at_2(__SplVar1, 2n);
    _xMutateInPlace_2(_self, _y);
    _yMutateInPlace_2(_self, _x);
    return null;
  }, ["self"]),
], [
  ["times", "asterisk"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCXNlbGYuYXBwbHlCaW5hcnlPcGVyYXRvcihhbk9iamVjdCwgdGltZXMvMikKCX0=",
  sl.annotateFunction(function (_self, _anObject) {
    /* Statements */
    return _applyBinaryOperator_3(_self, _anObject, _times_2);
  }, ["self", "anObject"]),
], [
  ["translate"],
  ["self", "delta"],
  "eyA6c2VsZiA6ZGVsdGEgfAoJCXNlbGYgKyBkZWx0YQoJfQ==",
  sl.annotateFunction(function (_self, _delta) {
    /* Statements */
    return _plusSign_2(_self, _delta);
  }, ["self", "delta"]),
]]);
_declareMethodList_3(["@Number"], "PlanarCoordinates", [[
  ["adaptToPlanarCoordinatesAndApply"],
  ["self", "operand", "aFunction/2"],
  "eyA6c2VsZiA6b3BlcmFuZCA6YUZ1bmN0aW9uLzIgfAoJCWFGdW5jdGlvbihvcGVyYW5kLCBQbGFuYXJDb29yZGluYXRlcyhzZWxmLCBzZWxmKSkKCX0=",
  sl.annotateFunction(function (_self, _operand, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _operand, _aFunction_2",
    ); /* Statements */
    return _aFunction_2(_operand, _PlanarCoordinates_2(_self, _self));
  }, ["self", "operand", "aFunction/2"]),
]]);
_declareMethodList_3(["@Number"], "PlanarCoordinates", [[
  ["PlanarCoordinates"],
  ["x", "y"],
  "eyA6eCA6eSB8CgkJeS5pc051bWJlci5pZiB7CgkJCXVuY2hlY2tlZFBsYW5hckNvb3JkaW5hdGVzKHgsIHkpCgkJfSB7CgkJCXkuYWRhcHRUb051bWJlckFuZEFwcGx5KHgsIFBsYW5hckNvb3JkaW5hdGVzLzIpCgkJfQoJfQ==",
  sl.annotateFunction(function (_x, _y) {
    /* Statements */
    return _if_3(
      _isNumber_1(_y),
      sl.annotateFunction(function () {
        /* Statements */
        return _uncheckedPlanarCoordinates_2(_x, _y);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _adaptToNumberAndApply_3(_y, _x, _PlanarCoordinates_2);
      }, []),
    );
  }, ["x", "y"]),
]]);
_declareMethodList_3(["List"], "PlanarCoordinates", [[
  ["PlanarCoordinates"],
  ["x", "y"],
  "eyA6eCA6eSB8CgkJeS5hZGFwdFRvQ29sbGVjdGlvbkFuZEFwcGx5KHgsIFBsYW5hckNvb3JkaW5hdGVzLzIpCgl9",
  sl.annotateFunction(function (_x, _y) {
    /* Statements */
    return _adaptToCollectionAndApply_3(_y, _x, _PlanarCoordinates_2);
  }, ["x", "y"]),
], [
  ["PlanarCoordinates"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5hdFZlY3Rvck9yRWxlbWVudHdpc2UgeyA6ZWFjaCB8CgkJCWxldCBbeCwgeV0gPSBlYWNoOwoJCQluZXdQbGFuYXJDb29yZGluYXRlcygpLmluaXRpYWxpemVTbG90cyh4LCB5KQoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _atVectorOrElementwise_2(
      _self,
      sl.annotateFunction(function (_each) {
        /* Statements */
        let __SplVar2 = _assertIsOfSize_2(_each, 2n);
        let _x = _at_2(__SplVar2, 1n);
        let _y = _at_2(__SplVar2, 2n);
        return _initializeSlots_3(_newPlanarCoordinates_0(), _x, _y);
      }, ["each"]),
    );
  }, ["self"]),
]]);
_declareMethodList_3(["Record"], "PlanarCoordinates", [[
  ["PlanarCoordinates"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0ICh4OiB4LCB5OiB5KSA9IHNlbGY7CgkJUGxhbmFyQ29vcmRpbmF0ZXMoeCwgeSkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let __SplVar3 = _assertIsOfSize_2(_self, 2n);
    let _x = _at_2(__SplVar3, "x");
    let _y = _at_2(__SplVar3, "y");
    return _PlanarCoordinates_2(_x, _y);
  }, ["self"]),
]]);
