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
  function (_self) {
    return _BitSet_2(_commonResidueSet_1(_self), _modulus_1(_self));
  },
], [
  ["IdentitySet", "residueSetToIdentitySet"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb21tb25SZXNpZHVlU2V0LmNvcHkKCX0=",
  function (_self) {
    return _copy_1(_commonResidueSet_1(_self));
  },
], [
  ["List", "residueSetToList"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5wb3NpdGlvblZlY3RvcgoJfQ==",
  function (_self) {
    return _positionVector_1(_self);
  },
], [
  ["bitString"],
  ["self"],
  "eyA6c2VsZiB8CgkJQml0U2V0KHNlbGYpLmJpdFN0cmluZwoJfQ==",
  function (_self) {
    return _bitString_1(_BitSet_1(_self));
  },
], [
  ["bitVector"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHBvc2l0aW9ucyA9IHNlbGYuY29tbW9uUmVzaWR1ZVNldDsKCQkwLnRvKHNlbGYubW9kdWx1cykuY29sbGVjdCB7IDplYWNoIHwKCQkJcG9zaXRpb25zLmluY2x1ZGVzKGVhY2gpLmJvb2xlCgkJfQoJfQ==",
  function (_self) {
    let _positions = _commonResidueSet_1(_self);
    return _collect_2(_to_2(0n, _modulus_1(_self)), function (_each) {
      return _boole_1(_includes_2(_positions, _each));
    });
  },
], [
  ["boxNotation"],
  ["self"],
  "eyA6c2VsZiB8CgkJQml0U2V0KHNlbGYpLmJveE5vdGF0aW9uCgl9",
  function (_self) {
    return _boxNotation_1(_BitSet_1(_self));
  },
], [
  ["complement"],
  ["self"],
  "eyA6c2VsZiB8CgkJQml0U2V0KHNlbGYpLmNvbXBsZW1lbnQuUmVzaWR1ZVNldAoJfQ==",
  function (_self) {
    return _ResidueSet_1(_complement_1(_BitSet_1(_self)));
  },
], [
  ["do"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCXNlbGYuY29tbW9uUmVzaWR1ZVNldC5kbyhhRnVuY3Rpb24vMSkKCX0=",
  function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    );

    return _do_2(_commonResidueSet_1(_self), _aFunction_1);
  },
], [
  ["includeInPlace"],
  ["self", "anInteger"],
  "eyA6c2VsZiA6YW5JbnRlZ2VyIHwKCQlzZWxmLmNvbW1vblJlc2lkdWVTZXQuaW5jbHVkZSEoCgkJCWFuSW50ZWdlciAlIHNlbGYubW9kdWx1cwoJCSkKCX0=",
  function (_self, _anInteger) {
    return _includeInPlace_2(
      _commonResidueSet_1(_self),
      _percentSign_2(_anInteger, _modulus_1(_self)),
    );
  },
], [
  ["plus", "plusSign"],
  ["self", "anInteger"],
  "eyA6c2VsZiA6YW5JbnRlZ2VyIHwKCQlSZXNpZHVlU2V0KAoJCQlzZWxmLmNvbW1vblJlc2lkdWVTZXQgKyBhbkludGVnZXIsCgkJCXNlbGYubW9kdWx1cwoJCSkKCX0=",
  function (_self, _anInteger) {
    return _ResidueSet_2(
      _plusSign_2(_commonResidueSet_1(_self), _anInteger),
      _modulus_1(_self),
    );
  },
], [
  ["positionVector"],
  ["self"],
  "eyA6c2VsZiB8CgkJTGlzdChzZWxmLmNvbW1vblJlc2lkdWVTZXQpLnNvcnQKCX0=",
  function (_self) {
    return _sort_1(_List_1(_commonResidueSet_1(_self)));
  },
], [
  ["size"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb21tb25SZXNpZHVlU2V0LnNpemUKCX0=",
  function (_self) {
    return _size_1(_commonResidueSet_1(_self));
  },
], [
  ["species"],
  ["self"],
  "eyA6c2VsZiB8CgkJeyA6dW51c2VkIHwKCQkJUmVzaWR1ZVNldChbXSwgc2VsZi5tb2R1bHVzKQoJCX0KCX0=",
  function (_self) {
    return function (_unused) {
      return _ResidueSet_2([], _modulus_1(_self));
    };
  },
], [
  ["storeString"],
  ["self"],
  "eyA6c2VsZiB8CgkJJ1Jlc2lkdWVTZXQoJSwgJSknLmZvcm1hdCgKCQkJWwoJCQkJc2VsZi5wb3NpdGlvblZlY3Rvci5zdG9yZVN0cmluZywKCQkJCXNlbGYubW9kdWx1cy5wcmludFN0cmluZwoJCQldCgkJKQoJfQ==",
  function (_self) {
    return _format_2("ResidueSet(%, %)", [
      _storeString_1(_positionVector_1(_self)),
      _printString_1(_modulus_1(_self)),
    ]);
  },
], [
  ["subtract", "hyphenMinus"],
  ["self", "anInteger"],
  "eyA6c2VsZiA6YW5JbnRlZ2VyIHwKCQlSZXNpZHVlU2V0KAoJCQlzZWxmLmNvbW1vblJlc2lkdWVTZXQgLSBhbkludGVnZXIsCgkJCXNlbGYubW9kdWx1cwoJCSkKCX0=",
  function (_self, _anInteger) {
    return _ResidueSet_2(
      _hyphenMinus_2(_commonResidueSet_1(_self), _anInteger),
      _modulus_1(_self),
    );
  },
], [
  ["times", "asterisk"],
  ["self", "anInteger"],
  "eyA6c2VsZiA6YW5JbnRlZ2VyIHwKCQlSZXNpZHVlU2V0KAoJCQlzZWxmLmNvbW1vblJlc2lkdWVTZXQgKiBhbkludGVnZXIsCgkJCXNlbGYubW9kdWx1cwoJCSkKCX0=",
  function (_self, _anInteger) {
    return _ResidueSet_2(
      _asterisk_2(_commonResidueSet_1(_self), _anInteger),
      _modulus_1(_self),
    );
  },
]]);
_declareMethodList_3(["Integer"], "ResidueSet", [[
  ["leastResidueSystem"],
  ["modulus"],
  "eyA6bW9kdWx1cyB8CgkJUmVzaWR1ZVNldCgKCQkJMEwudG8obW9kdWx1cyAtIDFMKSwKCQkJbW9kdWx1cwoJCSkKCX0=",
  function (_modulus) {
    return _ResidueSet_2(_to_2(0n, _hyphenMinus_2(_modulus, 1n)), _modulus);
  },
]]);
_declareMethodList_3(["IdentitySet"], "ResidueSet", [[
  ["ResidueSet"],
  ["self", "modulus"],
  "eyA6c2VsZiA6bW9kdWx1cyB8CgkJdW5jaGVja2VkUmVzaWR1ZVNldCgKCQkJc2VsZiAlIG1vZHVsdXMsCgkJCW1vZHVsdXMKCQkpCgl9",
  function (_self, _modulus) {
    return _uncheckedResidueSet_2(_percentSign_2(_self, _modulus), _modulus);
  },
]]);
_declareMethodList_3(["@Collection"], "ResidueSet", [[
  ["ResidueSet"],
  ["self", "modulus"],
  "eyA6c2VsZiA6bW9kdWx1cyB8CgkJUmVzaWR1ZVNldCgKCQkJSWRlbnRpdHlTZXQoc2VsZiksCgkJCW1vZHVsdXMKCQkpCgl9",
  function (_self, _modulus) {
    return _ResidueSet_2(_IdentitySet_1(_self), _modulus);
  },
]]);
_declareMethodList_3(["BitSet"], "ResidueSet", [[
  ["ResidueSet"],
  ["self"],
  "eyA6c2VsZiB8CgkJUmVzaWR1ZVNldCgKCQkJc2VsZi5wb3NpdGlvblZlY3RvciwKCQkJc2VsZi5jYXBhY2l0eQoJCSkKCX0=",
  function (_self) {
    return _ResidueSet_2(_positionVector_1(_self), _capacity_1(_self));
  },
]]);
_declareMethodList_3(["String"], "ResidueSet", [[
  ["ResidueSet"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5CaXRTZXQuUmVzaWR1ZVNldAoJfQ==",
  function (_self) {
    return _ResidueSet_1(_BitSet_1(_self));
  },
]]);
