_declareType_6("Piecewise", false, "Piecewise", ["@Object", "@Equal"], [
  "pieces",
  "defaultValue",
], null);
_declareMethodList_3(["Piecewise"], "Piecewise", [[
  ["unaryFunction"],
  ["self"],
  "eyA6c2VsZiB8CgkJeyA6eCB8CgkJCXdpdGhSZXR1cm4geyA6cmV0dXJuLzEgfAoJCQkJc2VsZi5waWVjZXMuZG8geyA6ZWFjaCB8CgkJCQkJbGV0IGYvMSA9IGVhY2gua2V5OwoJCQkJCWYoeCkuaWZUcnVlIHsKCQkJCQkJbGV0IGcvMSA9IGVhY2gudmFsdWU7CgkJCQkJCWcoeCkucmV0dXJuCgkJCQkJfQoJCQkJfTsKCQkJCWxldCBmLzEgPSBzZWxmLmRlZmF1bHRWYWx1ZTsKCQkJCWYoeCkKCQkJfQoJCX0KCX0=",
  function (_self) {
    return function (_x) {
      return _withReturn_1(function (_return_1) {
        sl.splArityCheck(
          _return_1,
          1,
          "Function definition: _return_1",
        );

        _do_2(_pieces_1(_self), function (_each) {
          let _f_1 = _key_1(_each);
          sl.splArityCheck(
            _f_1,
            1,
            "Initializer: _f_1",
          );
          return _ifTrue_2(_f_1(_x), function () {
            let _g_1 = _value_1(_each);
            sl.splArityCheck(
              _g_1,
              1,
              "Initializer: _g_1",
            );
            return _return_1(_g_1(_x));
          });
        });
        let _f_1 = _defaultValue_1(_self);
        sl.splArityCheck(
          _f_1,
          1,
          "Initializer: _f_1",
        );
        return _f_1(_x);
      });
    };
  },
]]);
_declareMethodList_3(["List"], "Piecewise", [[
  ["Piecewise"],
  ["pieces", "defaultValue/1"],
  "eyA6cGllY2VzIDpkZWZhdWx0VmFsdWUvMSB8CgkJbmV3UGllY2V3aXNlKCkuaW5pdGlhbGl6ZVNsb3RzKHBpZWNlcywgZGVmYXVsdFZhbHVlLzEpCgl9",
  function (_pieces, _defaultValue_1) {
    sl.splArityCheck(
      _defaultValue_1,
      1,
      "Function definition: _pieces, _defaultValue_1",
    );

    return _initializeSlots_3(_newPiecewise_0(), _pieces, _defaultValue_1);
  },
], [
  ["Piecewise"],
  ["pieces"],
  "eyA6cGllY2VzIHwKCQlQaWVjZXdpc2UocGllY2VzLCAwLmNvbnN0YW50KQoJfQ==",
  function (_pieces) {
    return _Piecewise_2(_pieces, _constant_1(0n));
  },
]]);
