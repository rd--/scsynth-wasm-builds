/*  Requires: String  */

sl.addType(
  false,
  "BacktickQuotedString",
  "QuotedString",
  ["@Object", "@Store", "@Equal"],
  ["unquotedString"],
);

sl.copyTraitMethodsToType(
  "@Object",
  "BacktickQuotedString",
);

sl.copyTraitMethodsToType(
  "@Store",
  "BacktickQuotedString",
);

sl.copyTraitMethodsToType(
  "@Equal",
  "BacktickQuotedString",
);

sl.addMethodToExistingType(
  "BacktickQuotedString",
  "QuotedString",
  "printString",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _format_2("`%`", [_unquotedString_1(_self)]);
  }, ["self"]),
  "{ :self |\n\t\t'`%`'.format([self.unquotedString])\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "String",
  "QuotedString",
  "BacktickQuotedString",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _initializeSlots_2(_newBacktickQuotedString_0(), _self);
  }, ["self"]),
  "{ :self |\n\t\tnewBacktickQuotedString().initializeSlots(self)\n\t}",
);

sl.addType(
  false,
  "DoubleQuotedString",
  "QuotedString",
  ["@Object", "@Store", "@Equal"],
  ["unquotedString"],
);

sl.copyTraitMethodsToType(
  "@Object",
  "DoubleQuotedString",
);

sl.copyTraitMethodsToType(
  "@Store",
  "DoubleQuotedString",
);

sl.copyTraitMethodsToType(
  "@Equal",
  "DoubleQuotedString",
);

sl.addMethodToExistingType(
  "DoubleQuotedString",
  "QuotedString",
  "printString",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _format_2('"%"', [_unquotedString_1(_self)]);
  }, ["self"]),
  "{ :self |\n\t\t'\"%\"'.format([self.unquotedString])\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "String",
  "QuotedString",
  "DoubleQuotedString",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _initializeSlots_2(_newDoubleQuotedString_0(), _self);
  }, ["self"]),
  "{ :self |\n\t\tnewDoubleQuotedString().initializeSlots(self)\n\t}",
);
