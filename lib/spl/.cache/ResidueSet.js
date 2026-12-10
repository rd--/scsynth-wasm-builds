/*  Requires: BitSet String  */

_declareType_6(
  "ResidueSet",
  false,
  "ResidueSet",
  [
    "@Object",
    "@New",
    "@Store",
    "@Equal",
    "@Do",
    "@Collection",
    "@Add",
    "@Remove",
  ],
  ["commonResidueSet", "modulus"],
  "IdentitySet",
);
_declareMethodList_3(["ResidueSet"], "ResidueSet", [[
  ["BitSet", "residueSetToBitSet"],
  ["self"],
  "eyA6c2VsZiB8CgkJQml0U2V0KAoJCQlzZWxmLmNvbW1vblJlc2lkdWVTZXQsCgkJCXNlbGYubW9kdWx1cwoJCSkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _BitSet_2(_commonResidueSet_1(_self), _modulus_1(_self));
  }, ["self"]),
], [
  ["IdentitySet", "residueSetToIdentitySet"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb21tb25SZXNpZHVlU2V0LmNvcHkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _copy_1(_commonResidueSet_1(_self));
  }, ["self"]),
], [
  ["List", "residueSetToList"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5wb3NpdGlvblZlY3RvcgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _positionVector_1(_self);
  }, ["self"]),
], [
  ["bitString"],
  ["self"],
  "eyA6c2VsZiB8CgkJQml0U2V0KHNlbGYpLmJpdFN0cmluZwoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _bitString_1(_BitSet_1(_self));
  }, ["self"]),
], [
  ["bitVector"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHBvc2l0aW9ucyA9IHNlbGYuY29tbW9uUmVzaWR1ZVNldDsKCQkwLnRvKHNlbGYubW9kdWx1cykuY29sbGVjdCB7IDplYWNoIHwKCQkJcG9zaXRpb25zLmluY2x1ZGVzKGVhY2gpLmJvb2xlCgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _positions = _commonResidueSet_1(_self);
    return _collect_2(
      _to_2(0n, _modulus_1(_self)),
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _boole_1(_includes_2(_positions, _each));
      }, ["each"]),
    );
  }, ["self"]),
], [
  ["boxNotation"],
  ["self"],
  "eyA6c2VsZiB8CgkJQml0U2V0KHNlbGYpLmJveE5vdGF0aW9uCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _boxNotation_1(_BitSet_1(_self));
  }, ["self"]),
], [
  ["complement"],
  ["self"],
  "eyA6c2VsZiB8CgkJQml0U2V0KHNlbGYpLmNvbXBsZW1lbnQuUmVzaWR1ZVNldAoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _ResidueSet_1(_complement_1(_BitSet_1(_self)));
  }, ["self"]),
], [
  ["do"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCXNlbGYuY29tbW9uUmVzaWR1ZVNldC5kbyhhRnVuY3Rpb24vMSkKCX0=",
  sl.annotateFunction(function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    ); /* Statements */
    return _do_2(_commonResidueSet_1(_self), _aFunction_1);
  }, ["self", "aFunction/1"]),
], [
  ["includeInPlace"],
  ["self", "anInteger"],
  "eyA6c2VsZiA6YW5JbnRlZ2VyIHwKCQlzZWxmLmNvbW1vblJlc2lkdWVTZXQuaW5jbHVkZSEoCgkJCWFuSW50ZWdlciAlIHNlbGYubW9kdWx1cwoJCSkKCX0=",
  sl.annotateFunction(function (_self, _anInteger) {
    /* Statements */
    return _includeInPlace_2(
      _commonResidueSet_1(_self),
      _percentSign_2(_anInteger, _modulus_1(_self)),
    );
  }, ["self", "anInteger"]),
], [
  ["plus", "plusSign"],
  ["self", "anInteger"],
  "eyA6c2VsZiA6YW5JbnRlZ2VyIHwKCQlSZXNpZHVlU2V0KAoJCQlzZWxmLmNvbW1vblJlc2lkdWVTZXQgKyBhbkludGVnZXIsCgkJCXNlbGYubW9kdWx1cwoJCSkKCX0=",
  sl.annotateFunction(function (_self, _anInteger) {
    /* Statements */
    return _ResidueSet_2(
      _plusSign_2(_commonResidueSet_1(_self), _anInteger),
      _modulus_1(_self),
    );
  }, ["self", "anInteger"]),
], [
  ["positionVector"],
  ["self"],
  "eyA6c2VsZiB8CgkJTGlzdChzZWxmLmNvbW1vblJlc2lkdWVTZXQpLnNvcnQKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _sort_1(_List_1(_commonResidueSet_1(_self)));
  }, ["self"]),
], [
  ["size"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb21tb25SZXNpZHVlU2V0LnNpemUKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _size_1(_commonResidueSet_1(_self));
  }, ["self"]),
], [
  ["species"],
  ["self"],
  "eyA6c2VsZiB8CgkJeyA6dW51c2VkIHwKCQkJUmVzaWR1ZVNldChbXSwgc2VsZi5tb2R1bHVzKQoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return sl.annotateFunction(function (_unused) {
      /* Statements */
      return _ResidueSet_2([], _modulus_1(_self));
    }, ["unused"]);
  }, ["self"]),
], [
  ["storeString"],
  ["self"],
  "eyA6c2VsZiB8CgkJJ1Jlc2lkdWVTZXQoJSwgJSknLmZvcm1hdCgKCQkJWwoJCQkJc2VsZi5wb3NpdGlvblZlY3Rvci5zdG9yZVN0cmluZywKCQkJCXNlbGYubW9kdWx1cy5wcmludFN0cmluZwoJCQldCgkJKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _format_2("ResidueSet(%, %)", [
      _storeString_1(_positionVector_1(_self)),
      _printString_1(_modulus_1(_self)),
    ]);
  }, ["self"]),
], [
  ["subtract", "hyphenMinus"],
  ["self", "anInteger"],
  "eyA6c2VsZiA6YW5JbnRlZ2VyIHwKCQlSZXNpZHVlU2V0KAoJCQlzZWxmLmNvbW1vblJlc2lkdWVTZXQgLSBhbkludGVnZXIsCgkJCXNlbGYubW9kdWx1cwoJCSkKCX0=",
  sl.annotateFunction(function (_self, _anInteger) {
    /* Statements */
    return _ResidueSet_2(
      _hyphenMinus_2(_commonResidueSet_1(_self), _anInteger),
      _modulus_1(_self),
    );
  }, ["self", "anInteger"]),
], [
  ["times", "asterisk"],
  ["self", "anInteger"],
  "eyA6c2VsZiA6YW5JbnRlZ2VyIHwKCQlSZXNpZHVlU2V0KAoJCQlzZWxmLmNvbW1vblJlc2lkdWVTZXQgKiBhbkludGVnZXIsCgkJCXNlbGYubW9kdWx1cwoJCSkKCX0=",
  sl.annotateFunction(function (_self, _anInteger) {
    /* Statements */
    return _ResidueSet_2(
      _asterisk_2(_commonResidueSet_1(_self), _anInteger),
      _modulus_1(_self),
    );
  }, ["self", "anInteger"]),
]]);
_declareMethodList_3(["Integer", "@SmallInteger"], "ResidueSet", [[
  ["leastResidueSystem"],
  ["modulus"],
  "eyA6bW9kdWx1cyB8CgkJUmVzaWR1ZVNldCgKCQkJMEwudG8obW9kdWx1cyAtIDFMKSwKCQkJbW9kdWx1cwoJCSkKCX0=",
  sl.annotateFunction(function (_modulus) {
    /* Statements */
    return _ResidueSet_2(_to_2(0n, _hyphenMinus_2(_modulus, 1n)), _modulus);
  }, ["modulus"]),
]]);
_declareMethodList_3(["IdentitySet"], "ResidueSet", [[
  ["ResidueSet"],
  ["self", "modulus"],
  "eyA6c2VsZiA6bW9kdWx1cyB8CgkJdW5jaGVja2VkUmVzaWR1ZVNldCgKCQkJc2VsZiAlIG1vZHVsdXMsCgkJCW1vZHVsdXMKCQkpCgl9",
  sl.annotateFunction(function (_self, _modulus) {
    /* Statements */
    return _uncheckedResidueSet_2(_percentSign_2(_self, _modulus), _modulus);
  }, ["self", "modulus"]),
]]);
_declareMethodList_3(["@Collection"], "ResidueSet", [[
  ["ResidueSet"],
  ["self", "modulus"],
  "eyA6c2VsZiA6bW9kdWx1cyB8CgkJUmVzaWR1ZVNldCgKCQkJSWRlbnRpdHlTZXQoc2VsZiksCgkJCW1vZHVsdXMKCQkpCgl9",
  sl.annotateFunction(function (_self, _modulus) {
    /* Statements */
    return _ResidueSet_2(_IdentitySet_1(_self), _modulus);
  }, ["self", "modulus"]),
]]);
_declareMethodList_3(["BitSet"], "ResidueSet", [[
  ["ResidueSet"],
  ["self"],
  "eyA6c2VsZiB8CgkJUmVzaWR1ZVNldCgKCQkJc2VsZi5wb3NpdGlvblZlY3RvciwKCQkJc2VsZi5jYXBhY2l0eQoJCSkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _ResidueSet_2(_positionVector_1(_self), _capacity_1(_self));
  }, ["self"]),
]]);
_declareMethodList_3(["String"], "ResidueSet", [[
  ["ResidueSet"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5CaXRTZXQuUmVzaWR1ZVNldAoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _ResidueSet_1(_BitSet_1(_self));
  }, ["self"]),
]]);
