sl.addTrait("@ImplicitInteger", "ImplicitInteger");

sl.addMethodToExistingTrait(
  "@ImplicitInteger",
  "ImplicitInteger",
  "integerLength",
  ["self", "radix"],
  sl.annotateFunction(function (_self, _radix) {
    /* Statements */
    return _integerLength_2(_Integer_1(_self), _Integer_1(_radix));
  }, ["self", "radix"]),
  "{ :self :radix |\n\t\tintegerLength(Integer(self), Integer(radix))\n\t}",
);

sl.addMethodToExistingTrait(
  "@ImplicitInteger",
  "ImplicitInteger",
  "integerString",
  ["self", "radix"],
  sl.annotateFunction(function (_self, _radix) {
    /* Statements */
    return _integerString_2(_Integer_1(_self), _Integer_1(_radix));
  }, ["self", "radix"]),
  "{ :self :radix |\n\t\tintegerString(Integer(self), Integer(radix))\n\t}",
);
