_declareTrait_2("@Iterator", "Iterator");
_declareMethodList_3(["@Iterator"], "Iterator", [[
  ["next"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi50eXBlUmVzcG9uc2liaWxpdHkoJ0l0ZXJhdG9yPj5uZXh0JykKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _typeResponsibility_2(_self, "Iterator>>next");
  }, ["self"]),
]]);
_declareMethodList_3(["@Iterator"], "Iterator", [[
  ["Iterator"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _self;
  }, ["self"]),
], [
  ["any"],
  ["self", "numberOfElements"],
  "eyA6c2VsZiA6bnVtYmVyT2ZFbGVtZW50cyB8CgkJc2VsZi5uZXh0KG51bWJlck9mRWxlbWVudHMpCgl9",
  sl.annotateFunction(function (_self, _numberOfElements) {
    /* Statements */
    return _next_2(_self, _numberOfElements);
  }, ["self", "numberOfElements"]),
], [
  ["do"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCWxldCBlYWNoID0gc2VsZi5uZXh0OwoJCXsKCQkJZWFjaC5pc05pbAoJCX0ud2hpbGVGYWxzZSB7CgkJCWFGdW5jdGlvbihlYWNoKTsKCQkJZWFjaCA6PSBzZWxmLm5leHQKCQl9Cgl9",
  sl.annotateFunction(function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    ); /* Statements */
    let _each = _next_1(_self);
    return _whileFalse_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _isNil_1(_each);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        _aFunction_1(_each);
        return _each = _next_1(_self);
      }, []),
    );
  }, ["self", "aFunction/1"]),
], [
  ["isIterator"],
  ["self"],
  "eyA6c2VsZiB8CgkJdHJ1ZQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return true;
  }, ["self"]),
], [
  ["next"],
  ["self", "anInteger"],
  "eyA6c2VsZiA6YW5JbnRlZ2VyIHwKCQlsZXQgYW5zd2VyID0gW107CgkJYW5JbnRlZ2VyLnRpbWVzUmVwZWF0IHsKCQkJYW5zd2VyLmFkZExhc3QhKHNlbGYubmV4dCkKCQl9OwoJCWFuc3dlcgoJfQ==",
  sl.annotateFunction(function (_self, _anInteger) {
    /* Statements */
    let _answer = [];
    _timesRepeat_2(
      _anInteger,
      sl.annotateFunction(function () {
        /* Statements */
        return _addLastInPlace_2(_answer, _next_1(_self));
      }, []),
    );
    return _answer;
  }, ["self", "anInteger"]),
], [
  ["nextInto"],
  ["self", "aCollection"],
  "eyA6c2VsZiA6YUNvbGxlY3Rpb24gfAoJCXNlbGYubmV4dEludG9TdGFydGluZ0F0KGFDb2xsZWN0aW9uLnNpemUsIGFDb2xsZWN0aW9uLCAxKQoJfQ==",
  sl.annotateFunction(function (_self, _aCollection) {
    /* Statements */
    return _nextIntoStartingAt_4(
      _self,
      _size_1(_aCollection),
      _aCollection,
      1n,
    );
  }, ["self", "aCollection"]),
], [
  ["nextIntoStartingAt"],
  ["self", "n", "aCollection", "startIndex"],
  "eyA6c2VsZiA6biA6YUNvbGxlY3Rpb24gOnN0YXJ0SW5kZXggfAoJCWxldCBjb3VudCA9IHNlbGYucmVhZEludG9TdGFydGluZ0F0Q291bnQoYUNvbGxlY3Rpb24sIHN0YXJ0SW5kZXgsIG4pOwoJCShjb3VudCA9IG4pLmlmIHsKCQkJYUNvbGxlY3Rpb24KCQl9IHsKCQkJYUNvbGxlY3Rpb24uY29weUZyb21UbygxLCBzdGFydEluZGV4ICsgY291bnQgLSAxKQoJCX0KCX0=",
  sl.annotateFunction(function (_self, _n, _aCollection, _startIndex) {
    /* Statements */
    let _count = _readIntoStartingAtCount_4(
      _self,
      _aCollection,
      _startIndex,
      _n,
    );
    return _if_3(
      _equalsSign_2(_count, _n),
      sl.annotateFunction(function () {
        /* Statements */
        return _aCollection;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _copyFromTo_3(
          _aCollection,
          1n,
          _hyphenMinus_2(_plusSign_2(_startIndex, _count), 1n),
        );
      }, []),
    );
  }, ["self", "n", "aCollection", "startIndex"]),
], [
  ["nextMatchFor"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCWFuT2JqZWN0ID0gc2VsZi5uZXh0Cgl9",
  sl.annotateFunction(function (_self, _anObject) {
    /* Statements */
    return _equalsSign_2(_anObject, _next_1(_self));
  }, ["self", "anObject"]),
], [
  ["nextOrUpToEnd"],
  ["self", "maxNumberOfElements"],
  "eyA6c2VsZiA6bWF4TnVtYmVyT2ZFbGVtZW50cyB8CgkJbGV0IGFuc3dlciA9IFtdOwoJCXdpdGhSZXR1cm4geyA6cmV0dXJuLzEgfAoJCQltYXhOdW1iZXJPZkVsZW1lbnRzLnRpbWVzUmVwZWF0IHsKCQkJCWxldCBpdGVtID0gc2VsZi5uZXh0OwoJCQkJaXRlbS5pZk5pbCB7CgkJCQkJYW5zd2VyLnJldHVybgoJCQkJfTsKCQkJCWFuc3dlci5hZGRMYXN0IShpdGVtKQoJCQl9OwoJCQlhbnN3ZXIKCQl9Cgl9",
  sl.annotateFunction(function (_self, _maxNumberOfElements) {
    /* Statements */
    let _answer = [];
    return _withReturn_1(sl.annotateFunction(function (_return_1) {
      sl.splArityCheck(
        _return_1,
        1,
        "Function definition: _return_1",
      ); /* Statements */
      _timesRepeat_2(
        _maxNumberOfElements,
        sl.annotateFunction(function () {
          /* Statements */
          let _item = _next_1(_self);
          _ifNil_2(
            _item,
            sl.annotateFunction(function () {
              /* Statements */
              return _return_1(_answer);
            }, []),
          );
          return _addLastInPlace_2(_answer, _item);
        }, []),
      );
      return _answer;
    }, ["return/1"]));
  }, ["self", "maxNumberOfElements"]),
], [
  ["nextSatisfy"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCXdpdGhSZXR1cm4geyA6cmV0dXJuLzEgfAoJCQlzZWxmLmRvIHsgOmVhY2ggfAoJCQkJYUZ1bmN0aW9uKGVhY2gpLmlmVHJ1ZSB7CgkJCQkJZWFjaC5yZXR1cm4KCQkJCX0KCQkJfTsKCQkJJ0l0ZXJhdG9yPj5uZXh0U2F0aXNmeTogbm8gc2F0aXNmYWN0b3J5IGVsZW1lbnQnLmVycm9yCgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    ); /* Statements */
    return _withReturn_1(sl.annotateFunction(function (_return_1) {
      sl.splArityCheck(
        _return_1,
        1,
        "Function definition: _return_1",
      ); /* Statements */
      _do_2(
        _self,
        sl.annotateFunction(function (_each) {
          /* Statements */
          return _ifTrue_2(
            _aFunction_1(_each),
            sl.annotateFunction(function () {
              /* Statements */
              return _return_1(_each);
            }, []),
          );
        }, ["each"]),
      );
      return _error_1("Iterator>>nextSatisfy: no satisfactory element");
    }, ["return/1"]));
  }, ["self", "aFunction/1"]),
], [
  ["nextUntil"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCXNlbGYubmV4dFdoaWxlIHsgOmVhY2ggfAoJCQllYWNoLmFGdW5jdGlvbi5ub3QKCQl9Cgl9",
  sl.annotateFunction(function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    ); /* Statements */
    return _nextWhile_2(
      _self,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _not_1(_aFunction_1(_each));
      }, ["each"]),
    );
  }, ["self", "aFunction/1"]),
], [
  ["nextWhile"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCWxldCBhbnN3ZXIgPSBbXTsKCQlsZXQgbmV4dCA9IG5pbDsKCQl7CgkJCW5leHQgOj0gc2VsZi5uZXh0OwoJCQlhbnN3ZXIuYWRkTGFzdCEobmV4dCkKCQl9LmRvV2hpbGVUcnVlIHsKCQkJbmV4dC5hRnVuY3Rpb24KCQl9OwoJCWFuc3dlcgoJfQ==",
  sl.annotateFunction(function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    ); /* Statements */
    let _answer = [];
    let _next = null;
    _doWhileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        _next = _next_1(_self);
        return _addLastInPlace_2(_answer, _next);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _aFunction_1(_next);
      }, []),
    );
    return _answer;
  }, ["self", "aFunction/1"]),
], [
  ["readIntoStartingAtCount"],
  ["self", "aCollection", "startIndex", "n"],
  "eyA6c2VsZiA6YUNvbGxlY3Rpb24gOnN0YXJ0SW5kZXggOm4gfAoJCXdpdGhSZXR1cm4geyA6cmV0dXJuLzEgfAoJCQkwLnRvRG8obiAtIDEpIHsgOmkgfAoJCQkJbGV0IG9iaiA9IHNlbGYubmV4dC5pZk5pbCB7CgkJCQkJaS5yZXR1cm4KCQkJCX07CgkJCQlhQ29sbGVjdGlvbltzdGFydEluZGV4ICsgaV0gOj0gb2JqCgkJCX07CgkJCW4KCQl9Cgl9",
  sl.annotateFunction(function (_self, _aCollection, _startIndex, _n) {
    /* Statements */
    return _withReturn_1(sl.annotateFunction(function (_return_1) {
      sl.splArityCheck(
        _return_1,
        1,
        "Function definition: _return_1",
      ); /* Statements */
      _toDo_3(
        0n,
        _hyphenMinus_2(_n, 1n),
        sl.annotateFunction(function (_i) {
          /* Statements */
          let _obj = _ifNil_2(
            _next_1(_self),
            sl.annotateFunction(function () {
              /* Statements */
              return _return_1(_i);
            }, []),
          );
          return _putInPlace_3(
            _aCollection,
            _plusSign_2(_startIndex, _i),
            _obj,
          );
        }, ["i"]),
      );
      return _n;
    }, ["return/1"]));
  }, ["self", "aCollection", "startIndex", "n"]),
], [
  ["upTo"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCWxldCBhbnN3ZXIgPSBbXTsKCQlsZXQgbmV4dCA9IHNlbGYubmV4dDsKCQl7CgkJCW5leHQgPSBuaWwgfCB7CgkJCQluZXh0ID0gYW5PYmplY3QKCQkJfQoJCX0ud2hpbGVGYWxzZSB7CgkJCWFuc3dlci5hZGRMYXN0IShuZXh0KTsKCQkJbmV4dCA6PSBzZWxmLm5leHQKCQl9OwoJCWFuc3dlcgoJfQ==",
  sl.annotateFunction(function (_self, _anObject) {
    /* Statements */
    let _answer = [];
    let _next = _next_1(_self);
    _whileFalse_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _verticalLine_2(
          _equalsSign_2(_next, null),
          sl.annotateFunction(function () {
            /* Statements */
            return _equalsSign_2(_next, _anObject);
          }, []),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        _addLastInPlace_2(_answer, _next);
        return _next = _next_1(_self);
      }, []),
    );
    return _answer;
  }, ["self", "anObject"]),
], [
  ["upToEnd"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGFuc3dlciA9IFtdOwoJCXNlbGYuZG8geyA6ZWFjaCB8CgkJCWFuc3dlci5hZGRMYXN0IShlYWNoKQoJCX07CgkJYW5zd2VyCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _answer = [];
    _do_2(
      _self,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _addLastInPlace_2(_answer, _each);
      }, ["each"]),
    );
    return _answer;
  }, ["self"]),
]]);
_declareMethodList_3(["@Object"], "Iterator", [[
  ["isIterator"],
  ["self"],
  "eyA6c2VsZiB8CgkJZmFsc2UKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return false;
  }, ["self"]),
]]);
