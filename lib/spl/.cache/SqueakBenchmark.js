_declareMethodList_3(["Integer", "@SmallInteger"], "SqueakBenchmark", [[
  ["squeakBenchFib"],
  ["self"],
  "eyA6c2VsZiB8CgkJKHNlbGYgPCAyTCkuaWYgewoJCQkxTAoJCX0gewoJCQkoc2VsZiAtIDFMKS5zcXVlYWtCZW5jaEZpYiArIChzZWxmIC0gMkwpLnNxdWVha0JlbmNoRmliICsgMUwKCQl9Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _lessThanSign_2(_self, 2n),
      sl.annotateFunction(function () {
        /* Statements */
        return 1n;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _plusSign_2(
          _plusSign_2(
            _squeakBenchFib_1(_hyphenMinus_2(_self, 1n)),
            _squeakBenchFib_1(_hyphenMinus_2(_self, 2n)),
          ),
          1n,
        );
      }, []),
    );
  }, ["self"]),
], [
  ["squeakTinyBenchmarks"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHNpemUgPSA4MTkwTDsKCQlsZXQgY291bnQgPSBuaWw7CgkJc2VsZi50aW1lc1JlcGVhdCB7CgkJCWxldCBmbGFncyA9IExpc3Qoc2l6ZSwgdHJ1ZSk7CgkJCWNvdW50IDo9IDBMOwoJCQkxTC50b0RvKHNpemUpIHsgOmluZGV4IHwKCQkJCWZsYWdzW2luZGV4XS5pZlRydWUgewoJCQkJCWxldCBwcmltZSA9IGluZGV4ICsgMUw7CgkJCQkJbGV0IGsgPSBpbmRleCArIHByaW1lOwoJCQkJCXsKCQkJCQkJayA8PSBzaXplCgkJCQkJfS53aGlsZVRydWUgewoJCQkJCQlmbGFnc1trXSA6PSBmYWxzZTsKCQkJCQkJayA6PSBrICsgcHJpbWUKCQkJCQl9OwoJCQkJCWNvdW50IDo9IGNvdW50ICsgMUwKCQkJCX0KCQkJfQoJCX07CgkJY291bnQKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _size = 8190n;
    let _count = null;
    _timesRepeat_2(
      _self,
      sl.annotateFunction(function () {
        /* Statements */
        let _flags = _List_2(_size, true);
        _count = 0n;
        return _toDo_3(
          1n,
          _size,
          sl.annotateFunction(function (_index) {
            /* Statements */
            return _ifTrue_2(
              _at_2(_flags, _index),
              sl.annotateFunction(function () {
                /* Statements */
                let _prime = _plusSign_2(_index, 1n);
                let _k = _plusSign_2(_index, _prime);
                _whileTrue_2(
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _lessThanSignEqualsSign_2(_k, _size);
                  }, []),
                  sl.annotateFunction(function () {
                    /* Statements */
                    _putInPlace_3(_flags, _k, false);
                    return _k = _plusSign_2(_k, _prime);
                  }, []),
                );
                return _count = _plusSign_2(_count, 1n);
              }, []),
            );
          }, ["index"]),
        );
      }, []),
    );
    return _count;
  }, ["self"]),
]]);
