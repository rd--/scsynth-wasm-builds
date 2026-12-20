_declareTrait_2("@Do", "Do");
_declareMethodList_3(["@Do"], "Do", [[
  ["absMax"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pbmplY3RJbnRvKHNlbGYuYW55T25lLmFicykgeyA6YW5zd2VyIDplYWNoIHwKCQkJYW5zd2VyLm1heChlYWNoLmFicykKCQl9Cgl9",
  function (_self) {
    return _injectInto_3(
      _self,
      _abs_1(_anyOne_1(_self)),
      function (_answer, _each) {
        return _max_2(_answer, _abs_1(_each));
      },
    );
  },
], [
  ["allFalse", "noneTrue", "noneSatisfy"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCXdpdGhSZXR1cm4geyA6cmV0dXJuLzEgfAoJCQlzZWxmLmRvIHsgOmVhY2ggfAoJCQkJYUZ1bmN0aW9uKGVhY2gpLmlmVHJ1ZSB7CgkJCQkJZmFsc2UucmV0dXJuCgkJCQl9CgkJCX07CgkJCXRydWUKCQl9Cgl9",
  function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    );

    return _withReturn_1(function (_return_1) {
      sl.splArityCheck(
        _return_1,
        1,
        "Function definition: _return_1",
      );

      _do_2(_self, function (_each) {
        return _ifTrue_2(_aFunction_1(_each), function () {
          return _return_1(false);
        });
      });
      return true;
    });
  },
], [
  ["allFalse"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5hbGxGYWxzZShpZGVudGl0eS8xKQoJfQ==",
  function (_self) {
    return _allFalse_2(_self, _identity_1);
  },
], [
  ["allTrue", "allSatisfy"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCXdpdGhSZXR1cm4geyA6cmV0dXJuLzEgfAoJCQlzZWxmLmRvIHsgOmVhY2ggfAoJCQkJYUZ1bmN0aW9uKGVhY2gpLmlmRmFsc2UgewoJCQkJCWZhbHNlLnJldHVybgoJCQkJfQoJCQl9OwoJCQl0cnVlCgkJfQoJfQ==",
  function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    );

    return _withReturn_1(function (_return_1) {
      sl.splArityCheck(
        _return_1,
        1,
        "Function definition: _return_1",
      );

      _do_2(_self, function (_each) {
        return _ifFalse_2(_aFunction_1(_each), function () {
          return _return_1(false);
        });
      });
      return true;
    });
  },
], [
  ["allTrue"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5hbGxUcnVlKGlkZW50aXR5LzEpCgl9",
  function (_self) {
    return _allTrue_2(_self, _identity_1);
  },
], [
  ["and", "ampersand"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5hbGxTYXRpc2Z5KG51bGxhcnlBcHBseS8xKQoJfQ==",
  function (_self) {
    return _allSatisfy_2(_self, _nullaryApply_1);
  },
], [
  ["anyOne"],
  ["self"],
  "eyA6c2VsZiB8CgkJd2l0aFJldHVybiB7IDpyZXR1cm4vMSB8CgkJCXNlbGYuZG8geyA6ZWFjaCB8CgkJCQllYWNoLnJldHVybgoJCQl9OwoJCQlzZWxmLmVycm9yKCdARG8+PmFueU9uZTogZW1wdHkgaXRlcmFibGUnKQoJCX0KCX0=",
  function (_self) {
    return _withReturn_1(function (_return_1) {
      sl.splArityCheck(
        _return_1,
        1,
        "Function definition: _return_1",
      );

      _do_2(_self, function (_each) {
        return _return_1(_each);
      });
      return _error_2(_self, "@Do>>anyOne: empty iterable");
    });
  },
], [
  ["anyTrue", "anySatisfy"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCXdpdGhSZXR1cm4geyA6cmV0dXJuLzEgfAoJCQlzZWxmLmRvIHsgOmVhY2ggfAoJCQkJYUZ1bmN0aW9uKGVhY2gpLmlmVHJ1ZSB7CgkJCQkJdHJ1ZS5yZXR1cm4KCQkJCX0KCQkJfTsKCQkJZmFsc2UKCQl9Cgl9",
  function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    );

    return _withReturn_1(function (_return_1) {
      sl.splArityCheck(
        _return_1,
        1,
        "Function definition: _return_1",
      );

      _do_2(_self, function (_each) {
        return _ifTrue_2(_aFunction_1(_each), function () {
          return _return_1(true);
        });
      });
      return false;
    });
  },
], [
  ["anyTrue"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5hbnlUcnVlKGlkZW50aXR5LzEpCgl9",
  function (_self) {
    return _anyTrue_2(_self, _identity_1);
  },
], [
  ["cartesianProduct"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJbGV0IGFuc3dlciA9IFtdOwoJCXNlbGYuY2FydGVzaWFuUHJvZHVjdERvKG9wZXJhbmQpIHsgOmkgOmogfAoJCQlhbnN3ZXIuYWRkIShbaSwgal0pCgkJfTsKCQlhbnN3ZXIKCX0=",
  function (_self, _operand) {
    let _answer = [];
    _cartesianProductDo_3(_self, _operand, function (_i, _j) {
      return _addInPlace_2(_answer, [_i, _j]);
    });
    return _answer;
  },
], [
  ["cartesianProductDo"],
  ["self", "operand", "aFunction/2"],
  "eyA6c2VsZiA6b3BlcmFuZCA6YUZ1bmN0aW9uLzIgfAoJCXNlbGYuZG8geyA6eCB8CgkJCW9wZXJhbmQuZG8geyA6eSB8CgkJCQlhRnVuY3Rpb24oeCwgeSkKCQkJfQoJCX0KCX0=",
  function (_self, _operand, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _operand, _aFunction_2",
    );

    return _do_2(_self, function (_x) {
      return _do_2(_operand, function (_y) {
        return _aFunction_2(_x, _y);
      });
    });
  },
], [
  ["containsOnly"],
  ["x", "y"],
  "eyA6eCA6eSB8CgkJeC5hbGxTYXRpc2Z5IHsgOmkgfAoJCQl5LmluY2x1ZGVzKGkpCgkJfQoJfQ==",
  function (_x, _y) {
    return _allSatisfy_2(_x, function (_i) {
      return _includes_2(_y, _i);
    });
  },
], [
  ["count"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCWxldCBhbnN3ZXIgPSAwTDsKCQlzZWxmLmRvIHsgOmVhY2ggfAoJCQlhRnVuY3Rpb24oZWFjaCkuaWZUcnVlIHsKCQkJCWFuc3dlciA6PSBhbnN3ZXIgKyAxTAoJCQl9CgkJfTsKCQlhbnN3ZXIKCX0=",
  function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    );

    let _answer = 0n;
    _do_2(_self, function (_each) {
      return _ifTrue_2(_aFunction_1(_each), function () {
        return _answer = _plusSign_2(_answer, 1n);
      });
    });
    return _answer;
  },
], [
  ["countAll"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb3VudCB7IDp1bnVzZWRJdGVtIHwKCQkJdHJ1ZQoJCX0KCX0=",
  function (_self) {
    return _count_2(_self, function (_unusedItem) {
      return true;
    });
  },
], [
  ["countDistinct"],
  ["self", "aFunction/2"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzIgfAoJCWxldCBzZXQgPSBVbnNvcnRlZFNldCgpOwoJCXNldC5jb21wYXJhdG9yIDo9IGFGdW5jdGlvbi8yOwoJCXNlbGYuZG8geyA6ZWFjaCB8CgkJCXNldC5pbmNsdWRlIShlYWNoKQoJCX07CgkJc2V0LnNpemUKCX0=",
  function (_self, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _aFunction_2",
    );

    let _set = _UnsortedSet_0();
    _comparatorMutateInPlace_2(_set, _aFunction_2);
    _do_2(_self, function (_each) {
      return _includeInPlace_2(_set, _each);
    });
    return _size_1(_set);
  },
], [
  ["countIntegers"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJbGV0IFtwLCBxXSA9IG9wZXJhbmQ7CgkJbGV0IGFuc3dlciA9IExpc3QocSAtIHAgKyAxTCwgMEwpOwoJCXNlbGYuZG8geyA6ZWFjaCB8CgkJCSgKCQkJCWVhY2ggPj0gcCAmIHsKCQkJCQllYWNoIDw9IHEKCQkJCX0KCQkJKS5pZlRydWUgewoJCQkJbGV0IGluZGV4ID0gZWFjaCAtIHAgKyAxTDsKCQkJCWFuc3dlcltpbmRleF0gOj0gYW5zd2VyW2luZGV4XSArIDFMCgkJCX0KCQl9OwoJCWFuc3dlcgoJfQ==",
  function (_self, _operand) {
    let __SplVar1 = _assertIsOfSize_2(_operand, 2n);
    let _p = _at_2(__SplVar1, 1n);
    let _q = _at_2(__SplVar1, 2n);
    let _answer = _List_2(_plusSign_2(_hyphenMinus_2(_q, _p), 1n), 0n);
    _do_2(_self, function (_each) {
      return _ifTrue_2(
        _ampersand_2(_greaterThanSignEqualsSign_2(_each, _p), function () {
          return _lessThanSignEqualsSign_2(_each, _q);
        }),
        function () {
          let _index = _plusSign_2(_hyphenMinus_2(_each, _p), 1n);
          return _putInPlace_3(
            _answer,
            _index,
            _plusSign_2(_at_2(_answer, _index), 1n),
          );
        },
      );
    });
    return _answer;
  },
], [
  ["countOccurences"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCXNlbGYuY291bnQgeyA6ZWFjaCB8CgkJCWVhY2ggPSBhbk9iamVjdAoJCX0KCX0=",
  function (_self, _anObject) {
    return _count_2(_self, function (_each) {
      return _equalsSign_2(_each, _anObject);
    });
  },
], [
  ["deepAllTrue", "deepAllSatisfy"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCXdpdGhSZXR1cm4geyA6cmV0dXJuLzEgfAoJCQlzZWxmLmRlZXBEbyB7IDplYWNoIHwKCQkJCWFGdW5jdGlvbihlYWNoKS5pZkZhbHNlIHsKCQkJCQlmYWxzZS5yZXR1cm4KCQkJCX0KCQkJfTsKCQkJdHJ1ZQoJCX0KCX0=",
  function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    );

    return _withReturn_1(function (_return_1) {
      sl.splArityCheck(
        _return_1,
        1,
        "Function definition: _return_1",
      );

      _deepDo_2(_self, function (_each) {
        return _ifFalse_2(_aFunction_1(_each), function () {
          return _return_1(false);
        });
      });
      return true;
    });
  },
], [
  ["deepDo"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCWxldCB0eXBlID0gc2VsZi50eXBlTmFtZTsKCQlzZWxmLmRvIHsgOmVhY2ggfAoJCQkoZWFjaC50eXBlTmFtZSA9IHR5cGUpLmlmIHsKCQkJCWVhY2guZGVlcERvKGFGdW5jdGlvbi8xKQoJCQl9IHsKCQkJCWFGdW5jdGlvbihlYWNoKQoJCQl9CgkJfQoJfQ==",
  function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    );

    let _type = _typeName_1(_self);
    return _do_2(_self, function (_each) {
      return _if_3(_equalsSign_2(_typeName_1(_each), _type), function () {
        return _deepDo_2(_each, _aFunction_1);
      }, function () {
        return _aFunction_1(_each);
      });
    });
  },
], [
  ["deepInjectInto"],
  ["self", "initialValue", "aFunction/2"],
  "eyA6c2VsZiA6aW5pdGlhbFZhbHVlIDphRnVuY3Rpb24vMiB8CgkJc2VsZi5pbmplY3RJbnRvQnkoaW5pdGlhbFZhbHVlLCBhRnVuY3Rpb24vMiwgZGVlcERvLzIpCgl9",
  function (_self, _initialValue, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _initialValue, _aFunction_2",
    );

    return _injectIntoBy_4(_self, _initialValue, _aFunction_2, _deepDo_2);
  },
], [
  ["deepMax"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5kZWVwUmVkdWNlKG1heC8yKQoJfQ==",
  function (_self) {
    return _deepReduce_2(_self, _max_2);
  },
], [
  ["deepMin"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5kZWVwUmVkdWNlKG1pbi8yKQoJfQ==",
  function (_self) {
    return _deepReduce_2(_self, _min_2);
  },
], [
  ["deepMinMax"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5kZWVwSW5qZWN0SW50byhbSW5maW5pdHksIC1JbmZpbml0eV0pIHsgOm0gOnggfAoJCQltWzFdIDo9IG1bMV0ubWluKHgpOwoJCQltWzJdIDo9IG1bMl0ubWF4KHgpOwoJCQltCgkJfQoJfQ==",
  function (_self) {
    return _deepInjectInto_3(_self, [Infinity, -Infinity], function (_m, _x) {
      _putInPlace_3(_m, 1n, _min_2(_at_2(_m, 1n), _x));
      _putInPlace_3(_m, 2n, _max_2(_at_2(_m, 2n), _x));
      return _m;
    });
  },
], [
  ["deepReduce"],
  ["self", "aFunction/2"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzIgfAoJCXNlbGYucmVkdWNlVXNpbmcoYUZ1bmN0aW9uLzIsIGlkZW50aXR5LzEsIGRlZXBEby8yKQoJfQ==",
  function (_self, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _aFunction_2",
    );

    return _reduceUsing_4(_self, _aFunction_2, _identity_1, _deepDo_2);
  },
], [
  ["deepSum"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5kZWVwUmVkdWNlKCspCgl9",
  function (_self) {
    return _deepReduce_2(_self, _plusSign_2);
  },
], [
  ["detect"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCXNlbGYuZGV0ZWN0SWZOb25lKGFGdW5jdGlvbi8xKSB7CgkJCXNlbGYuZXJyb3IoJ0BEbz4+ZGV0ZWN0OiBub3QgZm91bmQnKQoJCX0KCX0=",
  function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    );

    return _detectIfNone_3(_self, _aFunction_1, function () {
      return _error_2(_self, "@Do>>detect: not found");
    });
  },
], [
  ["detect"],
  ["self", "count", "aFunction/1"],
  "eyA6c2VsZiA6Y291bnQgOmFGdW5jdGlvbi8xIHwKCQlsZXQgYW5zd2VyID0gW107CgkJd2l0aFJldHVybiB7IDpyZXR1cm4vMSB8CgkJCXNlbGYuZG8geyA6ZWFjaCB8CgkJCQlhRnVuY3Rpb24oZWFjaCkuaWZUcnVlIHsKCQkJCQlhbnN3ZXIuYWRkIShlYWNoKTsKCQkJCQljb3VudCA6PSBjb3VudCAtIDFMOwoJCQkJCShjb3VudCA8IDFMKS5pZlRydWUgewoJCQkJCQlhbnN3ZXIucmV0dXJuCgkJCQkJfQoJCQkJfQoJCQl9OwoJCQlzZWxmLmVycm9yKCdkZXRlY3QnKQoJCX0KCX0=",
  function (_self, _count, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _count, _aFunction_1",
    );

    let _answer = [];
    return _withReturn_1(function (_return_1) {
      sl.splArityCheck(
        _return_1,
        1,
        "Function definition: _return_1",
      );

      _do_2(_self, function (_each) {
        return _ifTrue_2(_aFunction_1(_each), function () {
          _addInPlace_2(_answer, _each);
          _count = _hyphenMinus_2(_count, 1n);
          return _ifTrue_2(_lessThanSign_2(_count, 1n), function () {
            return _return_1(_answer);
          });
        });
      });
      return _error_2(_self, "detect");
    });
  },
], [
  ["detectIfFound"],
  ["self", "aFunction/1", "foundFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgOmZvdW5kRnVuY3Rpb24vMSB8CgkJc2VsZi5kZXRlY3RJZkZvdW5kSWZOb25lKGFGdW5jdGlvbi8xLCBmb3VuZEZ1bmN0aW9uLzEpIHsKCQkJbmlsCgkJfQoJfQ==",
  function (_self, _aFunction_1, _foundFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1, _foundFunction_1",
    );
    sl.splArityCheck(
      _foundFunction_1,
      1,
      "Function definition: _self, _aFunction_1, _foundFunction_1",
    );

    return _detectIfFoundIfNone_4(
      _self,
      _aFunction_1,
      _foundFunction_1,
      function () {
        return null;
      },
    );
  },
], [
  ["detectIfFoundIfNone"],
  ["self", "aFunction/1", "foundFunction/1", "exceptionFunction/0"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgOmZvdW5kRnVuY3Rpb24vMSA6ZXhjZXB0aW9uRnVuY3Rpb24vMCB8CgkJc2VsZi5kZXRlY3RJZkZvdW5kSWZOb25lVXNpbmcoYUZ1bmN0aW9uLzEsIGZvdW5kRnVuY3Rpb24vMSwgZXhjZXB0aW9uRnVuY3Rpb24vMCwgZG8vMikKCX0=",
  function (_self, _aFunction_1, _foundFunction_1, _exceptionFunction_0) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1, _foundFunction_1, _exceptionFunction_0",
    );
    sl.splArityCheck(
      _foundFunction_1,
      1,
      "Function definition: _self, _aFunction_1, _foundFunction_1, _exceptionFunction_0",
    );
    sl.splArityCheck(
      _exceptionFunction_0,
      0,
      "Function definition: _self, _aFunction_1, _foundFunction_1, _exceptionFunction_0",
    );

    return _detectIfFoundIfNoneUsing_5(
      _self,
      _aFunction_1,
      _foundFunction_1,
      _exceptionFunction_0,
      _do_2,
    );
  },
], [
  ["detectIfFoundIfNoneUsing"],
  [
    "self",
    "aFunction/1",
    "foundFunction/1",
    "exceptionFunction/0",
    "doFunction/2",
  ],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgOmZvdW5kRnVuY3Rpb24vMSA6ZXhjZXB0aW9uRnVuY3Rpb24vMCA6ZG9GdW5jdGlvbi8yIHwKCQl3aXRoUmV0dXJuIHsgOnJldHVybi8xIHwKCQkJZG9GdW5jdGlvbihzZWxmKSB7IDplYWNoIHwKCQkJCWFGdW5jdGlvbihlYWNoKS5pZlRydWUgewoJCQkJCWZvdW5kRnVuY3Rpb24oZWFjaCkucmV0dXJuCgkJCQl9CgkJCX07CgkJCWV4Y2VwdGlvbkZ1bmN0aW9uKCkKCQl9Cgl9",
  function (
    _self,
    _aFunction_1,
    _foundFunction_1,
    _exceptionFunction_0,
    _doFunction_2,
  ) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1, _foundFunction_1, _exceptionFunction_0, _doFunction_2",
    );
    sl.splArityCheck(
      _foundFunction_1,
      1,
      "Function definition: _self, _aFunction_1, _foundFunction_1, _exceptionFunction_0, _doFunction_2",
    );
    sl.splArityCheck(
      _exceptionFunction_0,
      0,
      "Function definition: _self, _aFunction_1, _foundFunction_1, _exceptionFunction_0, _doFunction_2",
    );
    sl.splArityCheck(
      _doFunction_2,
      2,
      "Function definition: _self, _aFunction_1, _foundFunction_1, _exceptionFunction_0, _doFunction_2",
    );

    return _withReturn_1(function (_return_1) {
      sl.splArityCheck(
        _return_1,
        1,
        "Function definition: _return_1",
      );

      _doFunction_2(_self, function (_each) {
        return _ifTrue_2(_aFunction_1(_each), function () {
          return _return_1(_foundFunction_1(_each));
        });
      });
      return _exceptionFunction_0();
    });
  },
], [
  ["detectIfNone"],
  ["self", "aFunction/1", "whenAbsent/0"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgOndoZW5BYnNlbnQvMCB8CgkJc2VsZi5kZXRlY3RJZkZvdW5kSWZOb25lKGFGdW5jdGlvbi8xLCBpZGVudGl0eS8xLCB3aGVuQWJzZW50LzApCgl9",
  function (_self, _aFunction_1, _whenAbsent_0) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1, _whenAbsent_0",
    );
    sl.splArityCheck(
      _whenAbsent_0,
      0,
      "Function definition: _self, _aFunction_1, _whenAbsent_0",
    );

    return _detectIfFoundIfNone_4(
      _self,
      _aFunction_1,
      _identity_1,
      _whenAbsent_0,
    );
  },
], [
  ["detectMax"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCWxldCBtYXhFbGVtZW50ID0gbmlsOwoJCWxldCBtYXhWYWx1ZSA9IG5pbDsKCQlzZWxmLmRvIHsgOmVhY2ggfAoJCQltYXhWYWx1ZS5pZk5pbCB7CgkJCQltYXhFbGVtZW50IDo9IGVhY2g7CgkJCQltYXhWYWx1ZSA6PSBhRnVuY3Rpb24oZWFjaCkKCQkJfSB7CgkJCQlsZXQgbmV4dFZhbHVlID0gYUZ1bmN0aW9uKGVhY2gpOwoJCQkJKG5leHRWYWx1ZSA+IG1heFZhbHVlKS5pZlRydWUgewoJCQkJCW1heEVsZW1lbnQgOj0gZWFjaDsKCQkJCQltYXhWYWx1ZSA6PSBuZXh0VmFsdWUKCQkJCX0KCQkJfQoJCX07CgkJbWF4RWxlbWVudAoJfQ==",
  function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    );

    let _maxElement = null;
    let _maxValue = null;
    _do_2(_self, function (_each) {
      return _ifNil_3(_maxValue, function () {
        _maxElement = _each;
        return _maxValue = _aFunction_1(_each);
      }, function () {
        let _nextValue = _aFunction_1(_each);
        return _ifTrue_2(
          _greaterThanSign_2(_nextValue, _maxValue),
          function () {
            _maxElement = _each;
            return _maxValue = _nextValue;
          },
        );
      });
    });
    return _maxElement;
  },
], [
  ["detectMin"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCWxldCBtaW5FbGVtZW50ID0gbmlsOwoJCWxldCBtaW5WYWx1ZSA9IG5pbDsKCQlzZWxmLmRvIHsgOmVhY2ggfAoJCQltaW5WYWx1ZS5pZk5pbCB7CgkJCQltaW5FbGVtZW50IDo9IGVhY2g7CgkJCQltaW5WYWx1ZSA6PSBhRnVuY3Rpb24oZWFjaCkKCQkJfSB7CgkJCQlsZXQgbmV4dFZhbHVlID0gYUZ1bmN0aW9uKGVhY2gpOwoJCQkJKG5leHRWYWx1ZSA8IG1pblZhbHVlKS5pZlRydWUgewoJCQkJCW1pbkVsZW1lbnQgOj0gZWFjaDsKCQkJCQltaW5WYWx1ZSA6PSBuZXh0VmFsdWUKCQkJCX0KCQkJfQoJCX07CgkJbWluRWxlbWVudAoJfQ==",
  function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    );

    let _minElement = null;
    let _minValue = null;
    _do_2(_self, function (_each) {
      return _ifNil_3(_minValue, function () {
        _minElement = _each;
        return _minValue = _aFunction_1(_each);
      }, function () {
        let _nextValue = _aFunction_1(_each);
        return _ifTrue_2(_lessThanSign_2(_nextValue, _minValue), function () {
          _minElement = _each;
          return _minValue = _nextValue;
        });
      });
    });
    return _minElement;
  },
], [
  ["do"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCXNlbGYudHlwZVJlc3BvbnNpYmlsaXR5KCdARG8+PmRvJykKCX0=",
  function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    );

    return _typeResponsibility_2(_self, "@Do>>do");
  },
], [
  ["doSeparatedBy"],
  ["self", "elementFunction/1", "separatorFunction/0"],
  "eyA6c2VsZiA6ZWxlbWVudEZ1bmN0aW9uLzEgOnNlcGFyYXRvckZ1bmN0aW9uLzAgfAoJCWxldCBiZWZvcmVGaXJzdCA9IHRydWU7CgkJc2VsZi5kbyB7IDplYWNoIHwKCQkJYmVmb3JlRmlyc3QuaWYgewoJCQkJYmVmb3JlRmlyc3QgOj0gZmFsc2UKCQkJfSB7CgkJCQlzZXBhcmF0b3JGdW5jdGlvbigpCgkJCX07CgkJCWVsZW1lbnRGdW5jdGlvbihlYWNoKQoJCX0KCX0=",
  function (_self, _elementFunction_1, _separatorFunction_0) {
    sl.splArityCheck(
      _elementFunction_1,
      1,
      "Function definition: _self, _elementFunction_1, _separatorFunction_0",
    );
    sl.splArityCheck(
      _separatorFunction_0,
      0,
      "Function definition: _self, _elementFunction_1, _separatorFunction_0",
    );

    let _beforeFirst = true;
    return _do_2(_self, function (_each) {
      _if_3(_beforeFirst, function () {
        return _beforeFirst = false;
      }, function () {
        return _separatorFunction_0();
      });
      return _elementFunction_1(_each);
    });
  },
], [
  ["doWithBreak"],
  ["self", "aFunction/2"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzIgfAoJCXdpdGhSZXR1cm4geyA6cmV0dXJuLzEgfAoJCQlsZXQgYnJlYWsgPSB7CgkJCQluaWwucmV0dXJuCgkJCX07CgkJCXNlbGYuZG8geyA6ZWFjaCB8CgkJCQlhRnVuY3Rpb24oZWFjaCwgYnJlYWsvMCkKCQkJfQoJCX0KCX0=",
  function (_self, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _aFunction_2",
    );

    return _withReturn_1(function (_return_1) {
      sl.splArityCheck(
        _return_1,
        1,
        "Function definition: _return_1",
      );

      let _break_0 = function () {
        return _return_1(null);
      };
      sl.splArityCheck(
        _break_0,
        0,
        "Initializer: _break_0",
      );
      return _do_2(_self, function (_each) {
        return _aFunction_2(_each, _break_0);
      });
    });
  },
], [
  ["doWithout"],
  ["self", "aFunction/1", "anItem"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgOmFuSXRlbSB8CgkJc2VsZi5kbyB7IDplYWNoIHwKCQkJKGFuSXRlbSA9IGVhY2gpLmlmRmFsc2UgewoJCQkJYUZ1bmN0aW9uKGVhY2gpCgkJCX0KCQl9Cgl9",
  function (_self, _aFunction_1, _anItem) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1, _anItem",
    );

    return _do_2(_self, function (_each) {
      return _ifFalse_2(_equalsSign_2(_anItem, _each), function () {
        return _aFunction_1(_each);
      });
    });
  },
], [
  ["duplicatesSet"],
  ["c", "comparator/2"],
  "eyA6YyA6Y29tcGFyYXRvci8yIHwKCQlsZXQgYSA9IFNldChbXSwgY29tcGFyYXRvci8yKTsKCQlsZXQgYiA9IFNldChbXSwgY29tcGFyYXRvci8yKTsKCQljLmRvIHsgOnggfAoJCQlhLmluY2x1ZGVzKHgpLmlmIHsKCQkJCWIuaW5jbHVkZSEoeCkKCQkJfSB7CgkJCQlhLmFkZCEoeCkKCQkJfQoJCX07CgkJYgoJfQ==",
  function (_c, _comparator_2) {
    sl.splArityCheck(
      _comparator_2,
      2,
      "Function definition: _c, _comparator_2",
    );

    let _a = _Set_2([], _comparator_2);
    let _b = _Set_2([], _comparator_2);
    _do_2(_c, function (_x) {
      return _if_3(_includes_2(_a, _x), function () {
        return _includeInPlace_2(_b, _x);
      }, function () {
        return _addInPlace_2(_a, _x);
      });
    });
    return _b;
  },
], [
  ["evaluatingAnd", "ampersandAmpersand"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5hbGxTYXRpc2Z5KGlkZW50aXR5LzEpCgl9",
  function (_self) {
    return _allSatisfy_2(_self, _identity_1);
  },
], [
  ["evaluatingOr", "verticalLineVerticalLine"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5hbnlTYXRpc2Z5KGlkZW50aXR5LzEpCgl9",
  function (_self) {
    return _anySatisfy_2(_self, _identity_1);
  },
], [
  ["includes"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCXNlbGYuaW5jbHVkZXNCeShhbk9iamVjdCwgaXNFcXVhbC8yKQoJfQ==",
  function (_self, _anObject) {
    return _includesBy_3(_self, _anObject, _isEqual_2);
  },
], [
  ["includesAll"],
  ["self", "aCollection"],
  "eyA6c2VsZiA6YUNvbGxlY3Rpb24gfAoJCXdpdGhSZXR1cm4geyA6cmV0dXJuLzEgfAoJCQlhQ29sbGVjdGlvbi5kbyB7IDplbGVtIHwKCQkJCXNlbGYuaW5jbHVkZXMoZWxlbSkuaWZGYWxzZSB7CgkJCQkJZmFsc2UucmV0dXJuCgkJCQl9CgkJCX07CgkJCXRydWUKCQl9Cgl9",
  function (_self, _aCollection) {
    return _withReturn_1(function (_return_1) {
      sl.splArityCheck(
        _return_1,
        1,
        "Function definition: _return_1",
      );

      _do_2(_aCollection, function (_elem) {
        return _ifFalse_2(_includes_2(_self, _elem), function () {
          return _return_1(false);
        });
      });
      return true;
    });
  },
], [
  ["includesAny"],
  ["self", "aCollection"],
  "eyA6c2VsZiA6YUNvbGxlY3Rpb24gfAoJCXdpdGhSZXR1cm4geyA6cmV0dXJuLzEgfAoJCQlhQ29sbGVjdGlvbi5kbyB7IDplbGVtIHwKCQkJCXNlbGYuaW5jbHVkZXMoZWxlbSkuaWZUcnVlIHsKCQkJCQl0cnVlLnJldHVybgoJCQkJfQoJCQl9OwoJCQlmYWxzZQoJCX0KCX0=",
  function (_self, _aCollection) {
    return _withReturn_1(function (_return_1) {
      sl.splArityCheck(
        _return_1,
        1,
        "Function definition: _return_1",
      );

      _do_2(_aCollection, function (_elem) {
        return _ifTrue_2(_includes_2(_self, _elem), function () {
          return _return_1(true);
        });
      });
      return false;
    });
  },
], [
  ["includesBy"],
  ["self", "anObject", "aFunction/2"],
  "eyA6c2VsZiA6YW5PYmplY3QgOmFGdW5jdGlvbi8yIHwKCQlzZWxmLmFueVNhdGlzZnkgeyA6ZWFjaCB8CgkJCWFGdW5jdGlvbihlYWNoLCBhbk9iamVjdCkKCQl9Cgl9",
  function (_self, _anObject, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _anObject, _aFunction_2",
    );

    return _anySatisfy_2(_self, function (_each) {
      return _aFunction_2(_each, _anObject);
    });
  },
], [
  ["includesExactly"],
  ["self", "aCollection"],
  "eyA6c2VsZiA6YUNvbGxlY3Rpb24gfAoJCXNlbGYuaW5jbHVkZXNBbGwoYUNvbGxlY3Rpb24pICYgewoJCQlzZWxmLmluY2x1ZGVzT25seShhQ29sbGVjdGlvbikKCQl9Cgl9",
  function (_self, _aCollection) {
    return _ampersand_2(_includesAll_2(_self, _aCollection), function () {
      return _includesOnly_2(_self, _aCollection);
    });
  },
], [
  ["includesNone"],
  ["self", "aCollection"],
  "eyA6c2VsZiA6YUNvbGxlY3Rpb24gfAoJCXNlbGYuaW5jbHVkZXNBbnkoYUNvbGxlY3Rpb24pLm5vdAoJfQ==",
  function (_self, _aCollection) {
    return _not_1(_includesAny_2(_self, _aCollection));
  },
], [
  ["includesOnly"],
  ["self", "aCollection"],
  "eyA6c2VsZiA6YUNvbGxlY3Rpb24gfAoJCWFDb2xsZWN0aW9uLmluY2x1ZGVzQWxsKHNlbGYpCgl9",
  function (_self, _aCollection) {
    return _includesAll_2(_aCollection, _self);
  },
], [
  ["injectInto"],
  ["self", "initialValue", "aFunction/2"],
  "eyA6c2VsZiA6aW5pdGlhbFZhbHVlIDphRnVuY3Rpb24vMiB8CgkJc2VsZi5pbmplY3RJbnRvQnkoaW5pdGlhbFZhbHVlLCBhRnVuY3Rpb24vMiwgZG8vMikKCX0=",
  function (_self, _initialValue, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _initialValue, _aFunction_2",
    );

    return _injectIntoBy_4(_self, _initialValue, _aFunction_2, _do_2);
  },
], [
  ["injectIntoBy"],
  ["self", "initialValue", "aFunction/2", "doFunction/2"],
  "eyA6c2VsZiA6aW5pdGlhbFZhbHVlIDphRnVuY3Rpb24vMiA6ZG9GdW5jdGlvbi8yIHwKCQlsZXQgbmV4dFZhbHVlID0gaW5pdGlhbFZhbHVlOwoJCWRvRnVuY3Rpb24oc2VsZikgeyA6ZWFjaCB8CgkJCW5leHRWYWx1ZSA6PSBhRnVuY3Rpb24obmV4dFZhbHVlLCBlYWNoKQoJCX07CgkJbmV4dFZhbHVlCgl9",
  function (_self, _initialValue, _aFunction_2, _doFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _initialValue, _aFunction_2, _doFunction_2",
    );
    sl.splArityCheck(
      _doFunction_2,
      2,
      "Function definition: _self, _initialValue, _aFunction_2, _doFunction_2",
    );

    let _nextValue = _initialValue;
    _doFunction_2(_self, function (_each) {
      return _nextValue = _aFunction_2(_nextValue, _each);
    });
    return _nextValue;
  },
], [
  ["isDuplicateFree"],
  ["self", "comparator/2", "aFunction/1"],
  "eyA6c2VsZiA6Y29tcGFyYXRvci8yIDphRnVuY3Rpb24vMSB8CgkJd2l0aFJldHVybiB7IDpyZXR1cm4vMSB8CgkJCWxldCBpdGVtcyA9IGNvbXBhcmF0b3IvMi5jb21wYXJhdG9yVG9TZXRPckxpc3Q7CgkJCXNlbGYuZG8geyA6eCB8CgkJCQlsZXQgeSA9IGFGdW5jdGlvbih4KTsKCQkJCWl0ZW1zLmluY2x1ZGVzKHkpLmlmVHJ1ZSB7CgkJCQkJZmFsc2UucmV0dXJuCgkJCQl9OwoJCQkJaXRlbXMuYWRkISh5KQoJCQl9OwoJCQl0cnVlCgkJfQoJfQ==",
  function (_self, _comparator_2, _aFunction_1) {
    sl.splArityCheck(
      _comparator_2,
      2,
      "Function definition: _self, _comparator_2, _aFunction_1",
    );
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _comparator_2, _aFunction_1",
    );

    return _withReturn_1(function (_return_1) {
      sl.splArityCheck(
        _return_1,
        1,
        "Function definition: _return_1",
      );

      let _items = _comparatorToSetOrList_1(_comparator_2);
      _do_2(_self, function (_x) {
        let _y = _aFunction_1(_x);
        _ifTrue_2(_includes_2(_items, _y), function () {
          return _return_1(false);
        });
        return _addInPlace_2(_items, _y);
      });
      return true;
    });
  },
], [
  ["isDuplicateFree"],
  ["self", "comparator/2"],
  "eyA6c2VsZiA6Y29tcGFyYXRvci8yIHwKCQlzZWxmLmlzRHVwbGljYXRlRnJlZShjb21wYXJhdG9yLzIsIGlkZW50aXR5LzEpCgl9",
  function (_self, _comparator_2) {
    sl.splArityCheck(
      _comparator_2,
      2,
      "Function definition: _self, _comparator_2",
    );

    return _isDuplicateFree_3(_self, _comparator_2, _identity_1);
  },
], [
  ["isDuplicateFree"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc0R1cGxpY2F0ZUZyZWUoPSkKCX0=",
  function (_self) {
    return _isDuplicateFree_2(_self, _equalsSign_2);
  },
], [
  ["isProperSubset"],
  ["self", "aCollection"],
  "eyA6c2VsZiA6YUNvbGxlY3Rpb24gfAoJCWFDb2xsZWN0aW9uLmluY2x1ZGVzQWxsKHNlbGYpICYgewoJCQlzZWxmICE9IGFDb2xsZWN0aW9uCgkJfQoJfQ==",
  function (_self, _aCollection) {
    return _ampersand_2(_includesAll_2(_aCollection, _self), function () {
      return _exclamationMarkEqualsSign_2(_self, _aCollection);
    });
  },
], [
  ["isSubset"],
  ["self", "aCollection"],
  "eyA6c2VsZiA6YUNvbGxlY3Rpb24gfAoJCWFDb2xsZWN0aW9uLmluY2x1ZGVzQWxsKHNlbGYpCgl9",
  function (_self, _aCollection) {
    return _includesAll_2(_aCollection, _self);
  },
], [
  ["items"],
  ["self", "aFunction/2"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzIgfAoJCWxldCBhbnN3ZXIgPSBbXTsKCQlhRnVuY3Rpb24oc2VsZikgeyA6ZWFjaCB8CgkJCWFuc3dlci5hZGQhKGVhY2gpCgkJfTsKCQlhbnN3ZXIKCX0=",
  function (_self, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _aFunction_2",
    );

    let _answer = [];
    _aFunction_2(_self, function (_each) {
      return _addInPlace_2(_answer, _each);
    });
    return _answer;
  },
], [
  ["items"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pdGVtcyhkby8yKQoJfQ==",
  function (_self) {
    return _items_2(_self, _do_2);
  },
], [
  ["level"],
  ["self", "aList"],
  "eyA6c2VsZiA6YUxpc3QgfAoJCXNlbGYubGV2ZWxCeSB7IDpsZXZlbCB8CgkJCWFMaXN0LmluY2x1ZGVzKGxldmVsKQoJCX0KCX0=",
  function (_self, _aList) {
    return _levelBy_2(_self, function (_level) {
      return _includes_2(_aList, _level);
    });
  },
], [
  ["levelBy"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCWxldCBhbnN3ZXIgPSBbXTsKCQlzZWxmLndpdGhMZXZlbERvIHsgOmVhY2ggOmxldmVsIHwKCQkJYUZ1bmN0aW9uKGxldmVsKS5pZlRydWUgewoJCQkJYW5zd2VyLmFkZCEoZWFjaCkKCQkJfQoJCX07CgkJYW5zd2VyCgl9",
  function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    );

    let _answer = [];
    _withLevelDo_2(_self, function (_each, _level) {
      return _ifTrue_2(_aFunction_1(_level), function () {
        return _addInPlace_2(_answer, _each);
      });
    });
    return _answer;
  },
], [
  ["maxOn"],
  ["self", "f/1"],
  "eyA6c2VsZiA6Zi8xIHwKCQlzZWxmLm1pbkJ5IHsgOmEgOmIgfAoJCQlpc0dyZWF0ZXJPbihhLCBiLCBmLzEpCgkJfQoJfQ==",
  function (_self, _f_1) {
    sl.splArityCheck(
      _f_1,
      1,
      "Function definition: _self, _f_1",
    );

    return _minBy_2(_self, function (_a, _b) {
      return _isGreaterOn_3(_a, _b, _f_1);
    });
  },
], [
  ["maximalBy"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCWxldCB6ID0gc2VsZi5jb2xsZWN0KGFGdW5jdGlvbi8xKTsKCQlsZXQgaSA9IHouaW5kaWNlc09mKHoubWF4KTsKCQlzZWxmLnNlbGVjdEluZGljZXMoaSkKCX0=",
  function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    );

    let _z = _collect_2(_self, _aFunction_1);
    let _i = _indicesOf_2(_z, _max_1(_z));
    return _selectIndices_2(_self, _i);
  },
], [
  ["maximum", "max"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5yZWR1Y2UobWF4LzIpCgl9",
  function (_self) {
    return _reduce_2(_self, _max_2);
  },
], [
  ["minBy"],
  ["self", "aFunction/2"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzIgfAoJCXNlbGYucmVkdWNlIHsgOnAgOnEgfAoJCQlhRnVuY3Rpb24ocCwgcSkuaWYgewoJCQkJcAoJCQl9IHsKCQkJCXEKCQkJfQoJCX0KCX0=",
  function (_self, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _aFunction_2",
    );

    return _reduce_2(_self, function (_p, _q) {
      return _if_3(_aFunction_2(_p, _q), function () {
        return _p;
      }, function () {
        return _q;
      });
    });
  },
], [
  ["minOn"],
  ["self", "f/1"],
  "eyA6c2VsZiA6Zi8xIHwKCQlzZWxmLm1pbkJ5IHsgOmEgOmIgfAoJCQlpc0xlc3NPbihhLCBiLCBmLzEpCgkJfQoJfQ==",
  function (_self, _f_1) {
    sl.splArityCheck(
      _f_1,
      1,
      "Function definition: _self, _f_1",
    );

    return _minBy_2(_self, function (_a, _b) {
      return _isLessOn_3(_a, _b, _f_1);
    });
  },
], [
  ["minimalBy"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCWxldCB6ID0gc2VsZi5jb2xsZWN0KGFGdW5jdGlvbi8xKTsKCQlsZXQgaSA9IHouaW5kaWNlc09mKHoubWluKTsKCQlzZWxmLnNlbGVjdEluZGljZXMoaSkKCX0=",
  function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    );

    let _z = _collect_2(_self, _aFunction_1);
    let _i = _indicesOf_2(_z, _min_1(_z));
    return _selectIndices_2(_self, _i);
  },
], [
  ["minimum", "min"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5yZWR1Y2UobWluLzIpCgl9",
  function (_self) {
    return _reduce_2(_self, _min_2);
  },
], [
  ["minimumExcludedPositiveInteger"],
  ["x"],
  "eyA6eCB8CgkJeC5taW5pbXVtRXhjbHVkZWRWYWx1ZSgxLnRvKEluZmluaXR5KSkKCX0=",
  function (_x) {
    return _minimumExcludedValue_2(_x, _to_2(1n, Infinity));
  },
], [
  ["minimumExcludedValue"],
  ["x", "u"],
  "eyA6eCA6dSB8CgkJdS5kZXRlY3QgeyA6biB8CgkJCXguaW5jbHVkZXMobikubm90CgkJfQoJfQ==",
  function (_x, _u) {
    return _detect_2(_u, function (_n) {
      return _not_1(_includes_2(_x, _n));
    });
  },
], [
  ["minimumExcludedValue"],
  ["x"],
  "eyA6eCB8CgkJeC5taW5pbXVtRXhjbHVkZWRWYWx1ZSgwLnRvKEluZmluaXR5KSkKCX0=",
  function (_x) {
    return _minimumExcludedValue_2(_x, _to_2(0n, Infinity));
  },
], [
  ["minimumMaximum", "minMax"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IG1pbiA9IHNlbGYuYW55T25lOwoJCWxldCBtYXggPSBtaW47CgkJc2VsZi5kbyB7IDplYWNoIHwKCQkJbWluIDo9IG1pbi5taW4oZWFjaCk7CgkJCW1heCA6PSBtYXgubWF4KGVhY2gpCgkJfTsKCQlbbWluLCBtYXhdCgl9",
  function (_self) {
    let _min = _anyOne_1(_self);
    let _max = _min;
    _do_2(_self, function (_each) {
      _min = _min_2(_min, _each);
      return _max = _max_2(_max, _each);
    });
    return [_min, _max];
  },
], [
  ["neumaierSum"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHN1bSA9IDAuMDsKCQlsZXQgYyA9IDAuMDsKCQlzZWxmLmRvIHsgOmVhY2ggfAoJCQlsZXQgdCA9IHN1bSArIGVhY2g7CgkJCShzdW0uYWJzID49IGVhY2guYWJzKS5pZiB7CgkJCQljIDo9IGMgKyAoKHN1bSAtIHQpICsgZWFjaCkKCQkJfSB7CgkJCQljIDo9IGMgKyAoKGVhY2ggLSB0KSArIHN1bSkKCQkJfTsKCQkJc3VtIDo9IHQKCQl9OwoJCXN1bSArIGMKCX0=",
  function (_self) {
    let _sum = 0.0;
    let _c = 0.0;
    _do_2(_self, function (_each) {
      let _t = _plusSign_2(_sum, _each);
      _if_3(
        _greaterThanSignEqualsSign_2(_abs_1(_sum), _abs_1(_each)),
        function () {
          return _c = _plusSign_2(
            _c,
            _plusSign_2(_hyphenMinus_2(_sum, _t), _each),
          );
        },
        function () {
          return _c = _plusSign_2(
            _c,
            _plusSign_2(_hyphenMinus_2(_each, _t), _sum),
          );
        },
      );
      return _sum = _t;
    });
    return _plusSign_2(_sum, _c);
  },
], [
  ["noneTrue"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5ub25lU2F0aXNmeShpZGVudGl0eS8xKQoJfQ==",
  function (_self) {
    return _noneSatisfy_2(_self, _identity_1);
  },
], [
  ["occurrencesOf"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCWxldCB0YWxseSA9IDBMOwoJCXNlbGYuZG8geyA6ZWFjaCB8CgkJCShhbk9iamVjdCA9IGVhY2gpLmlmVHJ1ZSB7CgkJCQl0YWxseSA6PSB0YWxseSArIDFMCgkJCX0KCQl9OwoJCXRhbGx5Cgl9",
  function (_self, _anObject) {
    let _tally = 0n;
    _do_2(_self, function (_each) {
      return _ifTrue_2(_equalsSign_2(_anObject, _each), function () {
        return _tally = _plusSign_2(_tally, 1n);
      });
    });
    return _tally;
  },
], [
  ["oneSatisfies"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCXNlbGYuY291bnQoYUZ1bmN0aW9uLzEpID0gMUwKCX0=",
  function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    );

    return _equalsSign_2(_count_2(_self, _aFunction_1), 1n);
  },
], [
  ["or", "verticalLine"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5hbnlTYXRpc2Z5KG51bGxhcnlBcHBseS8xKQoJfQ==",
  function (_self) {
    return _anySatisfy_2(_self, _nullaryApply_1);
  },
], [
  ["product"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCXNlbGYuaXNFbXB0eS5pZiB7CgkJCTFMCgkJfSB7CgkJCWxldCBhID0gYUZ1bmN0aW9uKHNlbGYuZmlyc3QpOwoJCQlsZXQgYiA9IHNlbGYuYWxsQnV0Rmlyc3Q7CgkJCWIuaW5qZWN0SW50byhhKSB7IDppIDpqIHwKCQkJCWkgKiBhRnVuY3Rpb24oaikKCQkJfQoJCX0KCX0=",
  function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    );

    return _if_3(_isEmpty_1(_self), function () {
      return 1n;
    }, function () {
      let _a = _aFunction_1(_first_1(_self));
      let _b = _allButFirst_1(_self);
      return _injectInto_3(_b, _a, function (_i, _j) {
        return _asterisk_2(_i, _aFunction_1(_j));
      });
    });
  },
], [
  ["product"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pZkVtcHR5IHsKCQkJMUwKCQl9IHsKCQkJc2VsZi5yZWR1Y2UodGltZXMvMikKCQl9Cgl9",
  function (_self) {
    return _ifEmpty_3(_self, function () {
      return 1n;
    }, function () {
      return _reduce_2(_self, _times_2);
    });
  },
], [
  ["range"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5tYXggLSBzZWxmLm1pbgoJfQ==",
  function (_self) {
    return _hyphenMinus_2(_max_1(_self), _min_1(_self));
  },
], [
  ["reduce"],
  ["self", "aFunction/2"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzIgfAoJCXNlbGYucmVkdWNlVXNpbmcoYUZ1bmN0aW9uLzIsIGlkZW50aXR5LzEsIGRvLzIpCgl9",
  function (_self, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _aFunction_2",
    );

    return _reduceUsing_4(_self, _aFunction_2, _identity_1, _do_2);
  },
], [
  ["reduceUsing"],
  ["self", "reduceFunction/2", "priorFunction/1", "iterationFunction/2"],
  "eyA6c2VsZiA6cmVkdWNlRnVuY3Rpb24vMiA6cHJpb3JGdW5jdGlvbi8xIDppdGVyYXRpb25GdW5jdGlvbi8yIHwKCQlsZXQgaXNGaXJzdCA9IHRydWU7CgkJbGV0IG5leHRWYWx1ZSA9IG5pbDsKCQlzZWxmLml0ZXJhdGlvbkZ1bmN0aW9uIHsgOmVhY2ggfAoJCQlpc0ZpcnN0LmlmIHsKCQkJCW5leHRWYWx1ZSA6PSBwcmlvckZ1bmN0aW9uKGVhY2gpOwoJCQkJaXNGaXJzdCA6PSBmYWxzZQoJCQl9IHsKCQkJCW5leHRWYWx1ZSA6PSByZWR1Y2VGdW5jdGlvbihuZXh0VmFsdWUsIHByaW9yRnVuY3Rpb24oZWFjaCkpCgkJCX0KCQl9OwoJCWlzRmlyc3QuaWZUcnVlIHsKCQkJc2VsZi5lcnJvcigncmVkdWNlVXNpbmc6IGVtcHR5IGNvbGxlY3Rpb24nKQoJCX07CgkJbmV4dFZhbHVlCgl9",
  function (_self, _reduceFunction_2, _priorFunction_1, _iterationFunction_2) {
    sl.splArityCheck(
      _reduceFunction_2,
      2,
      "Function definition: _self, _reduceFunction_2, _priorFunction_1, _iterationFunction_2",
    );
    sl.splArityCheck(
      _priorFunction_1,
      1,
      "Function definition: _self, _reduceFunction_2, _priorFunction_1, _iterationFunction_2",
    );
    sl.splArityCheck(
      _iterationFunction_2,
      2,
      "Function definition: _self, _reduceFunction_2, _priorFunction_1, _iterationFunction_2",
    );

    let _isFirst = true;
    let _nextValue = null;
    _iterationFunction_2(_self, function (_each) {
      return _if_3(_isFirst, function () {
        _nextValue = _priorFunction_1(_each);
        return _isFirst = false;
      }, function () {
        return _nextValue = _reduceFunction_2(
          _nextValue,
          _priorFunction_1(_each),
        );
      });
    });
    _ifTrue_2(_isFirst, function () {
      return _error_2(_self, "reduceUsing: empty collection");
    });
    return _nextValue;
  },
], [
  ["rejectThenDo"],
  ["self", "rejectFunction/1", "doFunction/1"],
  "eyA6c2VsZiA6cmVqZWN0RnVuY3Rpb24vMSA6ZG9GdW5jdGlvbi8xIHwKCQlzZWxmLmRvIHsgOmVhY2ggfAoJCQlyZWplY3RGdW5jdGlvbihlYWNoKS5pZkZhbHNlIHsKCQkJCWRvRnVuY3Rpb24oZWFjaCkKCQkJfQoJCX0KCX0=",
  function (_self, _rejectFunction_1, _doFunction_1) {
    sl.splArityCheck(
      _rejectFunction_1,
      1,
      "Function definition: _self, _rejectFunction_1, _doFunction_1",
    );
    sl.splArityCheck(
      _doFunction_1,
      1,
      "Function definition: _self, _rejectFunction_1, _doFunction_1",
    );

    return _do_2(_self, function (_each) {
      return _ifFalse_2(_rejectFunction_1(_each), function () {
        return _doFunction_1(_each);
      });
    });
  },
], [
  ["selectThenDo"],
  ["self", "selectFunction/1", "doFunction/1"],
  "eyA6c2VsZiA6c2VsZWN0RnVuY3Rpb24vMSA6ZG9GdW5jdGlvbi8xIHwKCQlzZWxmLmRvIHsgOmVhY2ggfAoJCQlzZWxlY3RGdW5jdGlvbihlYWNoKS5pZlRydWUgewoJCQkJZG9GdW5jdGlvbihlYWNoKQoJCQl9CgkJfQoJfQ==",
  function (_self, _selectFunction_1, _doFunction_1) {
    sl.splArityCheck(
      _selectFunction_1,
      1,
      "Function definition: _self, _selectFunction_1, _doFunction_1",
    );
    sl.splArityCheck(
      _doFunction_1,
      1,
      "Function definition: _self, _selectFunction_1, _doFunction_1",
    );

    return _do_2(_self, function (_each) {
      return _ifTrue_2(_selectFunction_1(_each), function () {
        return _doFunction_1(_each);
      });
    });
  },
], [
  ["size"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHRhbGx5ID0gMEw7CgkJc2VsZi5kbyB7IDplYWNoIHwKCQkJdGFsbHkgOj0gdGFsbHkgKyAxTAoJCX07CgkJdGFsbHkKCX0=",
  function (_self) {
    let _tally = 0n;
    _do_2(_self, function (_each) {
      return _tally = _plusSign_2(_tally, 1n);
    });
    return _tally;
  },
], [
  ["sum"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCXNlbGYuaWZFbXB0eSB7CgkJCTBMCgkJfSB7CgkJCXNlbGYucmVkdWNlVXNpbmcocGx1cy8yLCBhRnVuY3Rpb24vMSwgZG8vMikKCQl9Cgl9",
  function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    );

    return _ifEmpty_3(_self, function () {
      return 0n;
    }, function () {
      return _reduceUsing_4(_self, _plus_2, _aFunction_1, _do_2);
    });
  },
], [
  ["sum"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pZkVtcHR5IHsKCQkJMEwKCQl9IHsKCQkJc2VsZi5yZWR1Y2UocGx1cy8yKQoJCX0KCX0=",
  function (_self) {
    return _ifEmpty_3(_self, function () {
      return 0n;
    }, function () {
      return _reduce_2(_self, _plus_2);
    });
  },
], [
  ["sumOfSquares"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zdW0oc3F1YXJlLzEpCgl9",
  function (_self) {
    return _sum_2(_self, _square_1);
  },
], [
  ["withLevelDo"],
  ["self", "aFunction/2", "level"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzIgOmxldmVsIHwKCQlsZXQgdHlwZSA9IHNlbGYudHlwZU5hbWU7CgkJc2VsZi5kbyB7IDplYWNoIHwKCQkJKGVhY2gudHlwZU5hbWUgPSB0eXBlKS5pZiB7CgkJCQllYWNoLndpdGhMZXZlbERvKGFGdW5jdGlvbi8yLCBsZXZlbCArIDFMKTsKCQkJCWFGdW5jdGlvbihlYWNoLCBsZXZlbCkKCQkJfSB7CgkJCQlhRnVuY3Rpb24oZWFjaCwgbGV2ZWwpCgkJCX0KCQl9Cgl9",
  function (_self, _aFunction_2, _level) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _aFunction_2, _level",
    );

    let _type = _typeName_1(_self);
    return _do_2(_self, function (_each) {
      return _if_3(_equalsSign_2(_typeName_1(_each), _type), function () {
        _withLevelDo_3(_each, _aFunction_2, _plusSign_2(_level, 1n));
        return _aFunction_2(_each, _level);
      }, function () {
        return _aFunction_2(_each, _level);
      });
    });
  },
], [
  ["withLevelDo"],
  ["self", "aFunction/2"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzIgfAoJCXNlbGYud2l0aExldmVsRG8oYUZ1bmN0aW9uLzIsIDFMKTsKCQlhRnVuY3Rpb24oc2VsZiwgMEwpOwoJCW5pbAoJfQ==",
  function (_self, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _aFunction_2",
    );

    _withLevelDo_3(_self, _aFunction_2, 1n);
    _aFunction_2(_self, 0n);
    return null;
  },
]]);
