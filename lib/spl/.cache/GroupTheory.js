_declareMethodList_3(["Integer"], "GroupTheory", [[
  ["finiteAbelianGroupCount"],
  ["n"],
  "eyA6biB8CgkJbi5mYWN0b3JJbnRlZ2VyCgkJLmNvbHVtbigyKQoJCS5wYXJ0aXRpb25zUAoJCS5wcm9kdWN0CgkJLkludGVnZXIKCX0=",
  function (_n) {
    return _Integer_1(
      _product_1(_partitionsP_1(_column_2(_factorInteger_1(_n), 2n))),
    );
  },
], [
  ["finiteGroupCount"],
  ["n"],
  "eyA6biB8CgkJbGV0IGEgPSBzeXN0ZW0ub2Vpc0JGaWxlRGF0YS5hdCgnQTAwMDAwMScpOwoJCWxldCBrID0gYS5zaXplOwoJCShuIDwgaykuaWYgewoJCQlhLmF0KG4gKyAxKQoJCX0gewoJCQluLmVycm9yKCdmaW5pdGVHcm91cENvdW50JykKCQl9Cgl9",
  function (_n) {
    let _a = _at_2(_oeisBFileData_1(_system), "A000001");
    let _k = _size_1(_a);
    return _if_3(_lessThanSign_2(_n, _k), function () {
      return _at_2(_a, _plusSign_2(_n, 1n));
    }, function () {
      return _error_2(_n, "finiteGroupCount");
    });
  },
]]);
_declareMethodList_3(["@Collection"], "GroupTheory", [[
  ["finiteAbelianGroupCount"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2xsZWN0KGZpbml0ZUFiZWxpYW5Hcm91cENvdW50LzEpCgl9",
  function (_self) {
    return _collect_2(_self, _finiteAbelianGroupCount_1);
  },
], [
  ["finiteGroupCount"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2xsZWN0KGZpbml0ZUdyb3VwQ291bnQvMSkKCX0=",
  function (_self) {
    return _collect_2(_self, _finiteGroupCount_1);
  },
]]);
