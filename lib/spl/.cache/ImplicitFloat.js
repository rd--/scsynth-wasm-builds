sl.addTrait("@ImplicitFloat", "ImplicitFloat");

sl.addMethodToExistingTrait(
  "@ImplicitFloat",
  "ImplicitFloat",
  "cubeRoot",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _cubeRoot_1(_Float_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tFloat(self).cubeRoot\n\t}",
);

sl.addMethodToExistingTrait(
  "@ImplicitFloat",
  "ImplicitFloat",
  "decimalStringToScale",
  ["self", "anInteger"],
  sl.annotateFunction(function (_self, _anInteger) {
    /* Statements */
    return _decimalStringToScale_2(_Float_1(_self), _anInteger);
  }, ["self", "anInteger"]),
  "{ :self :anInteger |\n\t\tFloat(self).decimalStringToScale(anInteger)\n\t}",
);

sl.addMethodToExistingTrait(
  "@ImplicitFloat",
  "ImplicitFloat",
  "exp",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _exp_1(_Float_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tFloat(self).exp\n\t}",
);

sl.addMethodToExistingTrait(
  "@ImplicitFloat",
  "ImplicitFloat",
  "isCloseBy",
  ["self", "aNumber", "epsilon"],
  sl.annotateFunction(function (_self, _aNumber, _epsilon) {
    /* Statements */
    return _ampersand_2(
      _isNumber_1(_aNumber),
      sl.annotateFunction(function () {
        /* Statements */
        return _isCloseBy_3(_Float_1(_self), _Float_1(_aNumber), _epsilon);
      }, []),
    );
  }, ["self", "aNumber", "epsilon"]),
  "{ :self :aNumber :epsilon |\n\t\taNumber.isNumber & {\n\t\t\tFloat(self).isCloseBy(\n\t\t\t\tFloat(aNumber),\n\t\t\t\tepsilon\n\t\t\t)\n\t\t}\n\t}",
);

sl.addMethodToExistingTrait(
  "@ImplicitFloat",
  "ImplicitFloat",
  "log",
  ["self", "base"],
  sl.annotateFunction(function (_self, _base) {
    /* Statements */
    return _log_2(_Float_1(_self), _base);
  }, ["self", "base"]),
  "{ :self :base |\n\t\tFloat(self).log(\n\t\t\tbase\n\t\t)\n\t}",
);

sl.addMethodToExistingTrait(
  "@ImplicitFloat",
  "ImplicitFloat",
  "log",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _log_1(_Float_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tFloat(self).log\n\t}",
);

sl.addMethodToExistingTrait(
  "@ImplicitFloat",
  "ImplicitFloat",
  "log10",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _log10_1(_Float_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tFloat(self).log10\n\t}",
);

sl.addMethodToExistingTrait(
  "@ImplicitFloat",
  "ImplicitFloat",
  "log2",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _log2_1(_Float_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tFloat(self).log2\n\t}",
);

sl.addMethodToExistingTrait(
  "@ImplicitFloat",
  "ImplicitFloat",
  "nthRoot",
  ["self", "aNumber"],
  sl.annotateFunction(function (_self, _aNumber) {
    /* Statements */
    return _nthRoot_2(_Float_1(_self), _Float_1(_aNumber));
  }, ["self", "aNumber"]),
  "{ :self :aNumber |\n\t\tFloat(self).nthRoot(\n\t\t\tFloat(aNumber)\n\t\t)\n\t}",
);

sl.addMethodToExistingTrait(
  "@ImplicitFloat",
  "ImplicitFloat",
  "realDigits",
  ["self", "base", "size"],
  sl.annotateFunction(function (_self, _base, _size) {
    /* Statements */
    return _realDigits_3(_Float_1(_self), _base, _size);
  }, ["self", "base", "size"]),
  "{ :self :base :size |\n\t\tFloat(self).realDigits(\n\t\t\tbase,\n\t\t\tsize\n\t\t)\n\t}",
);

sl.addMethodToExistingTrait(
  "@ImplicitFloat",
  "ImplicitFloat",
  "realExponent",
  ["x", "b"],
  sl.annotateFunction(function (_x, _b) {
    /* Statements */
    return _log_2(_abs_1(_Float_1(_x)), _Float_1(_b));
  }, ["x", "b"]),
  "{ :x :b |\n\t\tFloat(x).abs.log(\n\t\t\tFloat(b)\n\t\t)\n\t}",
);

sl.addMethodToExistingTrait(
  "@ImplicitFloat",
  "ImplicitFloat",
  "squareRoot",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _sqrt_1(_Float_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tFloat(self).sqrt\n\t}",
);

sl.addMethodToExistingTrait(
  "@ImplicitFloat",
  "ImplicitFloat",
  "sqrt",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _sqrt_1(_Float_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tFloat(self).sqrt\n\t}",
);
