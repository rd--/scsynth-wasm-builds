_declareTrait_2("@Iterator", "Iterator");
_declareMethodList_3(["@Iterator"], "Iterator", [[
  ["next"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi50eXBlUmVzcG9uc2liaWxpdHkoJ0l0ZXJhdG9yPj5uZXh0JykKCX0=",
  function (_self) {
    return _typeResponsibility_2(_self, "Iterator>>next");
  },
]]);
_declareMethodList_3(["@Iterator"], "Iterator", [[
  ["Iterator"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZgoJfQ==",
  function (_self) {
    return _self;
  },
], [
  ["any"],
  ["self", "numberOfElements"],
  "eyA6c2VsZiA6bnVtYmVyT2ZFbGVtZW50cyB8CgkJc2VsZi5uZXh0KG51bWJlck9mRWxlbWVudHMpCgl9",
  function (_self, _numberOfElements) {
    return _next_2(_self, _numberOfElements);
  },
], [
  ["do"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCWxldCBlYWNoID0gc2VsZi5uZXh0OwoJCXsKCQkJZWFjaC5pc05pbAoJCX0ud2hpbGVGYWxzZSB7CgkJCWFGdW5jdGlvbihlYWNoKTsKCQkJZWFjaCA6PSBzZWxmLm5leHQKCQl9Cgl9",
  function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    );

    let _each = _next_1(_self);
    return _whileFalse_2(function () {
      return _isNil_1(_each);
    }, function () {
      _aFunction_1(_each);
      return _each = _next_1(_self);
    });
  },
], [["isIterator"], ["self"], "eyA6c2VsZiB8CgkJdHJ1ZQoJfQ==", function (_self) {
  return true;
}], [
  ["next"],
  ["self", "anInteger"],
  "eyA6c2VsZiA6YW5JbnRlZ2VyIHwKCQlsZXQgYW5zd2VyID0gW107CgkJYW5JbnRlZ2VyLnRpbWVzUmVwZWF0IHsKCQkJYW5zd2VyLmFkZExhc3QhKHNlbGYubmV4dCkKCQl9OwoJCWFuc3dlcgoJfQ==",
  function (_self, _anInteger) {
    let _answer = [];
    _timesRepeat_2(_anInteger, function () {
      return _addLastInPlace_2(_answer, _next_1(_self));
    });
    return _answer;
  },
], [
  ["nextInto"],
  ["self", "aCollection"],
  "eyA6c2VsZiA6YUNvbGxlY3Rpb24gfAoJCXNlbGYubmV4dEludG9TdGFydGluZ0F0KGFDb2xsZWN0aW9uLnNpemUsIGFDb2xsZWN0aW9uLCAxKQoJfQ==",
  function (_self, _aCollection) {
    return _nextIntoStartingAt_4(
      _self,
      _size_1(_aCollection),
      _aCollection,
      1n,
    );
  },
], [
  ["nextIntoStartingAt"],
  ["self", "n", "aCollection", "startIndex"],
  "eyA6c2VsZiA6biA6YUNvbGxlY3Rpb24gOnN0YXJ0SW5kZXggfAoJCWxldCBjb3VudCA9IHNlbGYucmVhZEludG9TdGFydGluZ0F0Q291bnQoYUNvbGxlY3Rpb24sIHN0YXJ0SW5kZXgsIG4pOwoJCShjb3VudCA9IG4pLmlmIHsKCQkJYUNvbGxlY3Rpb24KCQl9IHsKCQkJYUNvbGxlY3Rpb24uY29weUZyb21UbygxLCBzdGFydEluZGV4ICsgY291bnQgLSAxKQoJCX0KCX0=",
  function (_self, _n, _aCollection, _startIndex) {
    let _count = _readIntoStartingAtCount_4(
      _self,
      _aCollection,
      _startIndex,
      _n,
    );
    return _if_3(_equalsSign_2(_count, _n), function () {
      return _aCollection;
    }, function () {
      return _copyFromTo_3(
        _aCollection,
        1n,
        _hyphenMinus_2(_plusSign_2(_startIndex, _count), 1n),
      );
    });
  },
], [
  ["nextMatchFor"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCWFuT2JqZWN0ID0gc2VsZi5uZXh0Cgl9",
  function (_self, _anObject) {
    return _equalsSign_2(_anObject, _next_1(_self));
  },
], [
  ["nextOrUpToEnd"],
  ["self", "maxNumberOfElements"],
  "eyA6c2VsZiA6bWF4TnVtYmVyT2ZFbGVtZW50cyB8CgkJbGV0IGFuc3dlciA9IFtdOwoJCXdpdGhSZXR1cm4geyA6cmV0dXJuLzEgfAoJCQltYXhOdW1iZXJPZkVsZW1lbnRzLnRpbWVzUmVwZWF0IHsKCQkJCWxldCBpdGVtID0gc2VsZi5uZXh0OwoJCQkJaXRlbS5pZk5pbCB7CgkJCQkJYW5zd2VyLnJldHVybgoJCQkJfTsKCQkJCWFuc3dlci5hZGRMYXN0IShpdGVtKQoJCQl9OwoJCQlhbnN3ZXIKCQl9Cgl9",
  function (_self, _maxNumberOfElements) {
    let _answer = [];
    return _withReturn_1(function (_return_1) {
      sl.splArityCheck(
        _return_1,
        1,
        "Function definition: _return_1",
      );

      _timesRepeat_2(_maxNumberOfElements, function () {
        let _item = _next_1(_self);
        _ifNil_2(_item, function () {
          return _return_1(_answer);
        });
        return _addLastInPlace_2(_answer, _item);
      });
      return _answer;
    });
  },
], [
  ["nextSatisfy"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCXdpdGhSZXR1cm4geyA6cmV0dXJuLzEgfAoJCQlzZWxmLmRvIHsgOmVhY2ggfAoJCQkJYUZ1bmN0aW9uKGVhY2gpLmlmVHJ1ZSB7CgkJCQkJZWFjaC5yZXR1cm4KCQkJCX0KCQkJfTsKCQkJJ0l0ZXJhdG9yPj5uZXh0U2F0aXNmeTogbm8gc2F0aXNmYWN0b3J5IGVsZW1lbnQnLmVycm9yCgkJfQoJfQ==",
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
          return _return_1(_each);
        });
      });
      return _error_1("Iterator>>nextSatisfy: no satisfactory element");
    });
  },
], [
  ["nextUntil"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCXNlbGYubmV4dFdoaWxlIHsgOmVhY2ggfAoJCQllYWNoLmFGdW5jdGlvbi5ub3QKCQl9Cgl9",
  function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    );

    return _nextWhile_2(_self, function (_each) {
      return _not_1(_aFunction_1(_each));
    });
  },
], [
  ["nextWhile"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCWxldCBhbnN3ZXIgPSBbXTsKCQlsZXQgbmV4dCA9IG5pbDsKCQl7CgkJCW5leHQgOj0gc2VsZi5uZXh0OwoJCQlhbnN3ZXIuYWRkTGFzdCEobmV4dCkKCQl9LmRvV2hpbGVUcnVlIHsKCQkJbmV4dC5hRnVuY3Rpb24KCQl9OwoJCWFuc3dlcgoJfQ==",
  function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    );

    let _answer = [];
    let _next = null;
    _doWhileTrue_2(function () {
      _next = _next_1(_self);
      return _addLastInPlace_2(_answer, _next);
    }, function () {
      return _aFunction_1(_next);
    });
    return _answer;
  },
], [
  ["readIntoStartingAtCount"],
  ["self", "aCollection", "startIndex", "n"],
  "eyA6c2VsZiA6YUNvbGxlY3Rpb24gOnN0YXJ0SW5kZXggOm4gfAoJCXdpdGhSZXR1cm4geyA6cmV0dXJuLzEgfAoJCQkwLnRvRG8obiAtIDEpIHsgOmkgfAoJCQkJbGV0IG9iaiA9IHNlbGYubmV4dC5pZk5pbCB7CgkJCQkJaS5yZXR1cm4KCQkJCX07CgkJCQlhQ29sbGVjdGlvbltzdGFydEluZGV4ICsgaV0gOj0gb2JqCgkJCX07CgkJCW4KCQl9Cgl9",
  function (_self, _aCollection, _startIndex, _n) {
    return _withReturn_1(function (_return_1) {
      sl.splArityCheck(
        _return_1,
        1,
        "Function definition: _return_1",
      );

      _toDo_3(0n, _hyphenMinus_2(_n, 1n), function (_i) {
        let _obj = _ifNil_2(_next_1(_self), function () {
          return _return_1(_i);
        });
        return _putInPlace_3(_aCollection, _plusSign_2(_startIndex, _i), _obj);
      });
      return _n;
    });
  },
], [
  ["upTo"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCWxldCBhbnN3ZXIgPSBbXTsKCQlsZXQgbmV4dCA9IHNlbGYubmV4dDsKCQl7CgkJCW5leHQgPSBuaWwgfCB7CgkJCQluZXh0ID0gYW5PYmplY3QKCQkJfQoJCX0ud2hpbGVGYWxzZSB7CgkJCWFuc3dlci5hZGRMYXN0IShuZXh0KTsKCQkJbmV4dCA6PSBzZWxmLm5leHQKCQl9OwoJCWFuc3dlcgoJfQ==",
  function (_self, _anObject) {
    let _answer = [];
    let _next = _next_1(_self);
    _whileFalse_2(function () {
      return _verticalLine_2(_equalsSign_2(_next, null), function () {
        return _equalsSign_2(_next, _anObject);
      });
    }, function () {
      _addLastInPlace_2(_answer, _next);
      return _next = _next_1(_self);
    });
    return _answer;
  },
], [
  ["upToEnd"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGFuc3dlciA9IFtdOwoJCXNlbGYuZG8geyA6ZWFjaCB8CgkJCWFuc3dlci5hZGRMYXN0IShlYWNoKQoJCX07CgkJYW5zd2VyCgl9",
  function (_self) {
    let _answer = [];
    _do_2(_self, function (_each) {
      return _addLastInPlace_2(_answer, _each);
    });
    return _answer;
  },
]]);
_declareMethodList_3(["@Object"], "Iterator", [[
  ["isIterator"],
  ["self"],
  "eyA6c2VsZiB8CgkJZmFsc2UKCX0=",
  function (_self) {
    return false;
  },
]]);
