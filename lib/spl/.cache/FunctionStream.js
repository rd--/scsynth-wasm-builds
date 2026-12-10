/*  Requires: Iterator Stream  */

_declareType_6(
  "FunctionStream",
  false,
  "FunctionStream",
  ["@Object", "@Do", "@Iterator", "@Collection", "@Stream"],
  ["onNext", "onReset", "nextItem"],
  "Function",
);
_declareMethodList_3(["FunctionStream"], "FunctionStream", [[
  ["next"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGFuc3dlciA9IHNlbGYucGVlazsKCQlhbnN3ZXIuaWZOb3ROaWwgewoJCQlzZWxmLm5leHRJdGVtIDo9IG5pbAoJCX07CgkJYW5zd2VyCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _answer = _peek_1(_self);
    _ifNotNil_2(
      _answer,
      sl.annotateFunction(function () {
        /* Statements */
        return _nextItemMutateInPlace_2(_self, null);
      }, []),
    );
    return _answer;
  }, ["self"]),
], [
  ["peek"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5uZXh0SXRlbS5pZk5pbCB7CgkJCWxldCBmLzAgPSBzZWxmLm9uTmV4dDsKCQkJc2VsZi5uZXh0SXRlbSA6PSBmKCkKCQl9Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _ifNil_2(
      _nextItem_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        let _f_0 = _onNext_1(_self);
        sl.splArityCheck(_f_0, 0, "Initializer: _f_0");
        return _nextItemMutateInPlace_2(_self, _f_0());
      }, []),
    );
  }, ["self"]),
], [
  ["resetInPlace"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGYvMCA9IHNlbGYub25SZXNldDsKCQlmKCk7CgkJc2VsZi5uZXh0SXRlbSA6PSBuaWw7CgkJMAoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _f_0 = _onReset_1(_self);
    sl.splArityCheck(_f_0, 0, "Initializer: _f_0");
    _f_0();
    _nextItemMutateInPlace_2(_self, null);
    return 0n;
  }, ["self"]),
]]);
_declareMethodList_3(["Function"], "FunctionStream", [[
  ["FunctionStream"],
  ["onNext", "onReset"],
  "eyA6b25OZXh0IDpvblJlc2V0IHwKCQl1bmNoZWNrZWRGdW5jdGlvblN0cmVhbShvbk5leHQsIG9uUmVzZXQsIG5pbCkKCX0=",
  sl.annotateFunction(function (_onNext, _onReset) {
    /* Statements */
    return _uncheckedFunctionStream_3(_onNext, _onReset, null);
  }, ["onNext", "onReset"]),
], [
  ["fixedPoint"],
  ["self/1", "anObject"],
  "eyA6c2VsZi8xIDphbk9iamVjdCB8CgkJc2VsZi8xLmZpeGVkUG9pbnQoYW5PYmplY3QsIH4pCgl9",
  sl.annotateFunction(function (_self_1, _anObject) {
    sl.splArityCheck(
      _self_1,
      1,
      "Function definition: _self_1, _anObject",
    ); /* Statements */
    return _fixedPoint_3(_self_1, _anObject, _tilde_2);
  }, ["self/1", "anObject"]),
], [
  ["fixedPoint"],
  ["self/1", "anObject", "aFunction/2"],
  "eyA6c2VsZi8xIDphbk9iamVjdCA6YUZ1bmN0aW9uLzIgfAoJCXNlbGYvMS5maXhlZFBvaW50TGlzdChhbk9iamVjdCwgYUZ1bmN0aW9uLzIpLmxhc3QKCX0=",
  sl.annotateFunction(function (_self_1, _anObject, _aFunction_2) {
    sl.splArityCheck(
      _self_1,
      1,
      "Function definition: _self_1, _anObject, _aFunction_2",
    );
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self_1, _anObject, _aFunction_2",
    ); /* Statements */
    return _last_1(_fixedPointList_3(_self_1, _anObject, _aFunction_2));
  }, ["self/1", "anObject", "aFunction/2"]),
], [
  ["fixedPointList"],
  ["self/1", "anObject"],
  "eyA6c2VsZi8xIDphbk9iamVjdCB8CgkJc2VsZi8xLmZpeGVkUG9pbnRMaXN0KGFuT2JqZWN0LCB+KQoJfQ==",
  sl.annotateFunction(function (_self_1, _anObject) {
    sl.splArityCheck(
      _self_1,
      1,
      "Function definition: _self_1, _anObject",
    ); /* Statements */
    return _fixedPointList_3(_self_1, _anObject, _tilde_2);
  }, ["self/1", "anObject"]),
], [
  ["fixedPointList"],
  ["self/1", "anObject", "aFunction/2"],
  "eyA6c2VsZi8xIDphbk9iamVjdCA6YUZ1bmN0aW9uLzIgfAoJCWxldCBwcmV2aW91cyA9IG5pbDsKCQlzZWxmLzEuaXRlcmF0ZShhbk9iamVjdCkubmV4dFVudGlsIHsgOmVhY2ggfAoJCQlsZXQgY29udGludWUgPSBwcmV2aW91cy5pc05vdE5pbCAmIHsKCQkJCWFGdW5jdGlvbihwcmV2aW91cywgZWFjaCkKCQkJfTsKCQkJcHJldmlvdXMgOj0gZWFjaDsKCQkJY29udGludWUKCQl9Cgl9",
  sl.annotateFunction(function (_self_1, _anObject, _aFunction_2) {
    sl.splArityCheck(
      _self_1,
      1,
      "Function definition: _self_1, _anObject, _aFunction_2",
    );
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self_1, _anObject, _aFunction_2",
    ); /* Statements */
    let _previous = null;
    return _nextUntil_2(
      _iterate_2(_self_1, _anObject),
      sl.annotateFunction(function (_each) {
        /* Statements */
        let _continue = _ampersand_2(
          _isNotNil_1(_previous),
          sl.annotateFunction(function () {
            /* Statements */
            return _aFunction_2(_previous, _each);
          }, []),
        );
        _previous = _each;
        return _continue;
      }, ["each"]),
    );
  }, ["self/1", "anObject", "aFunction/2"]),
], [
  ["iterate"],
  ["self/1", "anObject"],
  "eyA6c2VsZi8xIDphbk9iamVjdCB8CgkJbGV0IHN0YXRlID0geyBhbk9iamVjdCB9OwoJCUZ1bmN0aW9uU3RyZWFtIHsKCQkJbGV0IG5leHRJdGVtID0gc3RhdGUoKTsKCQkJc3RhdGUvMCA6PSB7IHNlbGYobmV4dEl0ZW0pIH07CgkJCW5leHRJdGVtCgkJfSB7CgkJCXN0YXRlLzAgOj0geyBhbk9iamVjdCB9CgkJfQoJfQ==",
  sl.annotateFunction(function (_self_1, _anObject) {
    sl.splArityCheck(
      _self_1,
      1,
      "Function definition: _self_1, _anObject",
    ); /* Statements */
    let _state_0 = sl.annotateFunction(function () {
      /* Statements */
      return _anObject;
    }, []);
    sl.splArityCheck(_state_0, 0, "Initializer: _state_0");
    return _FunctionStream_2(
      sl.annotateFunction(function () {
        /* Statements */
        let _nextItem = _state_0();
        _state_0 = sl.annotateFunction(function () {
          /* Statements */
          return _self_1(_nextItem);
        }, []);
        return _nextItem;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _state_0 = sl.annotateFunction(function () {
          /* Statements */
          return _anObject;
        }, []);
      }, []),
    );
  }, ["self/1", "anObject"]),
], [
  ["nestList"],
  ["self/1", "anObject", "count"],
  "eyA6c2VsZi8xIDphbk9iamVjdCA6Y291bnQgfAoJCXNlbGYvMS5pdGVyYXRlKGFuT2JqZWN0KS5uZXh0KGNvdW50ICsgMSkKCX0=",
  sl.annotateFunction(function (_self_1, _anObject, _count) {
    sl.splArityCheck(
      _self_1,
      1,
      "Function definition: _self_1, _anObject, _count",
    ); /* Statements */
    return _next_2(_iterate_2(_self_1, _anObject), _plusSign_2(_count, 1n));
  }, ["self/1", "anObject", "count"]),
], [
  ["nestListDistinct"],
  ["self/1", "anObject"],
  "eyA6c2VsZi8xIDphbk9iamVjdCB8CgkJbGV0IG5leHRJdGVtID0gYW5PYmplY3Q7CgkJbGV0IGFuc3dlciA9IFtdOwoJCXsKCQkJYW5zd2VyLmFkZCEobmV4dEl0ZW0pOwoJCQluZXh0SXRlbSA6PSBzZWxmKG5leHRJdGVtKQoJCX0uZG9XaGlsZVRydWUgewoJCQlhbnN3ZXIuaW5jbHVkZXMobmV4dEl0ZW0pLm5vdAoJCX07CgkJW2Fuc3dlciwgbmV4dEl0ZW1dCgl9",
  sl.annotateFunction(function (_self_1, _anObject) {
    sl.splArityCheck(
      _self_1,
      1,
      "Function definition: _self_1, _anObject",
    ); /* Statements */
    let _nextItem = _anObject;
    let _answer = [];
    _doWhileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        _addInPlace_2(_answer, _nextItem);
        return _nextItem = _self_1(_nextItem);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _not_1(_includes_2(_answer, _nextItem));
      }, []),
    );
    return [_answer, _nextItem];
  }, ["self/1", "anObject"]),
], [
  ["nestWhileList"],
  ["self/1", "anObject", "aFunction/1"],
  "eyA6c2VsZi8xIDphbk9iamVjdCA6YUZ1bmN0aW9uLzEgfAoJCXNlbGYvMS5pdGVyYXRlKGFuT2JqZWN0KS5uZXh0V2hpbGUoYUZ1bmN0aW9uLzEpCgl9",
  sl.annotateFunction(function (_self_1, _anObject, _aFunction_1) {
    sl.splArityCheck(
      _self_1,
      1,
      "Function definition: _self_1, _anObject, _aFunction_1",
    );
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self_1, _anObject, _aFunction_1",
    ); /* Statements */
    return _nextWhile_2(_iterate_2(_self_1, _anObject), _aFunction_1);
  }, ["self/1", "anObject", "aFunction/1"]),
]]);
_declareMethodList_3(["@Stream"], "FunctionStream", [[
  ["adaptToNumberAndApply"],
  ["self", "aNumber", "aFunction/2"],
  "eyA6c2VsZiA6YU51bWJlciA6YUZ1bmN0aW9uLzIgfAoJCXNlbGYuY29sbGVjdCB7IDplYWNoIHwKCQkJYUZ1bmN0aW9uKGFOdW1iZXIsIGVhY2gpCgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _aNumber, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _aNumber, _aFunction_2",
    ); /* Statements */
    return _collect_2(
      _self,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _aFunction_2(_aNumber, _each);
      }, ["each"]),
    );
  }, ["self", "aNumber", "aFunction/2"]),
], [
  ["adaptToStreamAndApply"],
  ["self", "aStream", "aFunction/2"],
  "eyA6c2VsZiA6YVN0cmVhbSA6YUZ1bmN0aW9uLzIgfAoJCWxldCBpc0F0RW5kID0gZmFsc2U7CgkJRnVuY3Rpb25TdHJlYW0gewoJCQlpc0F0RW5kLmlmIHsKCQkJCW5pbAoJCQl9IHsKCQkJCWxldCBwID0gc2VsZi5uZXh0OwoJCQkJbGV0IHEgPSBhU3RyZWFtLm5leHQ7CgkJCQkocC5pc05pbCB8IHsKCQkJCQlxLmlzTmlsCgkJCQl9KS5pZiB7CgkJCQkJaXNBdEVuZCA6PSB0cnVlOwoJCQkJCW5pbAoJCQkJfSB7CgkJCQkJYUZ1bmN0aW9uKHAsIHEpCgkJCQl9CgkJCX0KCQl9IHsKCQkJc2VsZi5yZXNldCE7CgkJCWFTdHJlYW0ucmVzZXQhOwoJCQlpc0F0RW5kIDo9IGZhbHNlCgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _aStream, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _aStream, _aFunction_2",
    ); /* Statements */
    let _isAtEnd = false;
    return _FunctionStream_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _isAtEnd,
          sl.annotateFunction(function () {
            /* Statements */
            return null;
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            let _p = _next_1(_self);
            let _q = _next_1(_aStream);
            return _if_3(
              _verticalLine_2(
                _isNil_1(_p),
                sl.annotateFunction(function () {
                  /* Statements */
                  return _isNil_1(_q);
                }, []),
              ),
              sl.annotateFunction(function () {
                /* Statements */
                _isAtEnd = true;
                return null;
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                return _aFunction_2(_p, _q);
              }, []),
            );
          }, []),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        _resetInPlace_1(_self);
        _resetInPlace_1(_aStream);
        return _isAtEnd = false;
      }, []),
    );
  }, ["self", "aStream", "aFunction/2"]),
], [
  ["collect"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCUZ1bmN0aW9uU3RyZWFtIHsKCQkJbGV0IG5leHRJdGVtID0gc2VsZi5uZXh0OwoJCQluZXh0SXRlbS5pc05pbC5pZiB7CgkJCQluaWwKCQkJfSB7CgkJCQlhRnVuY3Rpb24obmV4dEl0ZW0pCgkJCX0KCQl9IHsKCQkJc2VsZi5yZXNldCEKCQl9Cgl9",
  sl.annotateFunction(function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    ); /* Statements */
    return _FunctionStream_2(
      sl.annotateFunction(function () {
        /* Statements */
        let _nextItem = _next_1(_self);
        return _if_3(
          _isNil_1(_nextItem),
          sl.annotateFunction(function () {
            /* Statements */
            return null;
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _aFunction_1(_nextItem);
          }, []),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _resetInPlace_1(_self);
      }, []),
    );
  }, ["self", "aFunction/1"]),
], [
  ["concatenation", "plusSignPlusSign"],
  ["self", "aStream"],
  "eyA6c2VsZiA6YVN0cmVhbSB8CgkJRnVuY3Rpb25TdHJlYW0gewoJCQlzZWxmLmlzQXRFbmQuaWYgewoJCQkJYVN0cmVhbS5uZXh0CgkJCX0gewoJCQkJc2VsZi5uZXh0CgkJCX0KCQl9IHsKCQkJc2VsZi5yZXNldCE7CgkJCWFTdHJlYW0ucmVzZXQhCgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _aStream) {
    /* Statements */
    return _FunctionStream_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _isAtEnd_1(_self),
          sl.annotateFunction(function () {
            /* Statements */
            return _next_1(_aStream);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _next_1(_self);
          }, []),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        _resetInPlace_1(_self);
        return _resetInPlace_1(_aStream);
      }, []),
    );
  }, ["self", "aStream"]),
], [
  ["cycle"],
  ["self"],
  "eyA6c2VsZiB8CgkJRnVuY3Rpb25TdHJlYW0gewoJCQlzZWxmLmlzQXRFbmQuaWZUcnVlIHsKCQkJCXNlbGYucmVzZXQhCgkJCX07CgkJCXNlbGYubmV4dAoJCX0gewoJCQlzZWxmLnJlc2V0IQoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _FunctionStream_2(
      sl.annotateFunction(function () {
        /* Statements */
        _ifTrue_2(
          _isAtEnd_1(_self),
          sl.annotateFunction(function () {
            /* Statements */
            return _resetInPlace_1(_self);
          }, []),
        );
        return _next_1(_self);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _resetInPlace_1(_self);
      }, []),
    );
  }, ["self"]),
], [
  ["divide", "solidus"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCWFuT2JqZWN0LmFkYXB0VG9TdHJlYW1BbmRBcHBseShzZWxmLCAvKQoJfQ==",
  sl.annotateFunction(function (_self, _anObject) {
    /* Statements */
    return _adaptToStreamAndApply_3(_anObject, _self, _solidus_2);
  }, ["self", "anObject"]),
], [
  ["drop"],
  ["input", "count"],
  "eyA6aW5wdXQgOmNvdW50IHwKCQlpbnB1dC5uZXh0KGNvdW50KTsKCQlGdW5jdGlvblN0cmVhbSB7CgkJCWlucHV0Lm5leHQKCQl9IHsKCQkJaW5wdXQucmVzZXQhOwoJCQlpbnB1dC5uZXh0KGNvdW50KQoJCX0KCX0=",
  sl.annotateFunction(function (_input, _count) {
    /* Statements */
    _next_2(_input, _count);
    return _FunctionStream_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _next_1(_input);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        _resetInPlace_1(_input);
        return _next_2(_input, _count);
      }, []),
    );
  }, ["input", "count"]),
], [
  ["duplicateEach"],
  ["input", "repeats"],
  "eyA6aW5wdXQgOnJlcGVhdHMgfAoJCWxldCByZW1haW4gPSAxOwoJCWxldCBuZXh0SXRlbSA9IG5pbDsKCQlGdW5jdGlvblN0cmVhbSB7CgkJCXJlbWFpbiA6PSByZW1haW4gLSAxOwoJCQkocmVtYWluIDw9IDApLmlmVHJ1ZSB7CgkJCQlyZW1haW4gOj0gcmVwZWF0cy5uZXh0OwoJCQkJbmV4dEl0ZW0gOj0gaW5wdXQubmV4dAoJCQl9OwoJCQluZXh0SXRlbQoJCX0gewoJCQlpbnB1dC5yZXNldCE7CgkJCXJlcGVhdHMucmVzZXQhOwoJCQlyZW1haW4gOj0gMQoJCX0KCX0=",
  sl.annotateFunction(function (_input, _repeats) {
    /* Statements */
    let _remain = 1n;
    let _nextItem = null;
    return _FunctionStream_2(
      sl.annotateFunction(function () {
        /* Statements */
        _remain = _hyphenMinus_2(_remain, 1n);
        _ifTrue_2(
          _lessThanSignEqualsSign_2(_remain, 0n),
          sl.annotateFunction(function () {
            /* Statements */
            _remain = _next_1(_repeats);
            return _nextItem = _next_1(_input);
          }, []),
        );
        return _nextItem;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        _resetInPlace_1(_input);
        _resetInPlace_1(_repeats);
        return _remain = 1n;
      }, []),
    );
  }, ["input", "repeats"]),
], [
  ["enumerate"],
  ["input"],
  "eyA6aW5wdXQgfAoJCWxldCBuZXh0SW5kZXggPSAxOwoJCUZ1bmN0aW9uU3RyZWFtIHsKCQkJbGV0IGl0ZW0gPSBpbnB1dC5uZXh0OwoJCQlpdGVtLmlzTmlsLmlmIHsKCQkJCW5pbAoJCQl9IHsKCQkJCWxldCBpbmRleCA9IG5leHRJbmRleDsKCQkJCW5leHRJbmRleCA6PSBuZXh0SW5kZXggKyAxOwoJCQkJW2luZGV4LCBpdGVtXQoJCQl9CgkJfSB7CgkJCWlucHV0LnJlc2V0ITsKCQkJbmV4dEluZGV4IDo9IDEKCQl9Cgl9",
  sl.annotateFunction(function (_input) {
    /* Statements */
    let _nextIndex = 1n;
    return _FunctionStream_2(
      sl.annotateFunction(function () {
        /* Statements */
        let _item = _next_1(_input);
        return _if_3(
          _isNil_1(_item),
          sl.annotateFunction(function () {
            /* Statements */
            return null;
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            let _index = _nextIndex;
            _nextIndex = _plusSign_2(_nextIndex, 1n);
            return [_index, _item];
          }, []),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        _resetInPlace_1(_input);
        return _nextIndex = 1n;
      }, []),
    );
  }, ["input"]),
], [
  ["plus", "plusSign"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCWFuT2JqZWN0LmFkYXB0VG9TdHJlYW1BbmRBcHBseShzZWxmLCArKQoJfQ==",
  sl.annotateFunction(function (_self, _anObject) {
    /* Statements */
    return _adaptToStreamAndApply_3(_anObject, _self, _plusSign_2);
  }, ["self", "anObject"]),
], [
  ["power", "circumflexAccent"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCWFuT2JqZWN0LmFkYXB0VG9TdHJlYW1BbmRBcHBseShzZWxmLCBeKQoJfQ==",
  sl.annotateFunction(function (_self, _anObject) {
    /* Statements */
    return _adaptToStreamAndApply_3(_anObject, _self, _circumflexAccent_2);
  }, ["self", "anObject"]),
], [
  ["prefixSum"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zY2FuKCspCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _scan_2(_self, _plusSign_2);
  }, ["self"]),
], [
  ["reject"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCXNlbGYuc2VsZWN0IHsgOmVhY2ggfAoJCQlhRnVuY3Rpb24oZWFjaCkubm90CgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    ); /* Statements */
    return _select_2(
      _self,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _not_1(_aFunction_1(_each));
      }, ["each"]),
    );
  }, ["self", "aFunction/1"]),
], [
  ["removeSuccesiveDuplicates"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHByZXZpb3VzID0gbmlsOwoJCXNlbGYucmVqZWN0IHsgOmVhY2ggfAoJCQkoZWFjaCA9IHByZXZpb3VzKS5pZiB7CgkJCQl0cnVlCgkJCX0gewoJCQkJcHJldmlvdXMgOj0gZWFjaDsKCQkJCWZhbHNlCgkJCX0KCQl9Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _previous = null;
    return _reject_2(
      _self,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _if_3(
          _equalsSign_2(_each, _previous),
          sl.annotateFunction(function () {
            /* Statements */
            return true;
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            _previous = _each;
            return false;
          }, []),
        );
      }, ["each"]),
    );
  }, ["self"]),
], [
  ["repeat"],
  ["self", "repeats"],
  "eyA6c2VsZiA6cmVwZWF0cyB8CgkJbGV0IHJlcGVhdCA9IDE7CgkJRnVuY3Rpb25TdHJlYW0gewoJCQlsZXQgbmV4dEl0ZW0gPSBzZWxmLm5leHQ7CgkJCSgKCQkJCW5leHRJdGVtLmlzTmlsICYgewoJCQkJCXJlcGVhdCA8IHJlcGVhdHMKCQkJCX0KCQkJKS5pZlRydWUgewoJCQkJc2VsZi5yZXNldCE7CgkJCQlyZXBlYXQgOj0gcmVwZWF0ICsgMTsKCQkJCW5leHRJdGVtIDo9IHNlbGYubmV4dAoJCQl9OwoJCQluZXh0SXRlbQoJCX0gewoJCQlzZWxmLnJlc2V0ITsKCQkJcmVwZWF0IDo9IDEKCQl9Cgl9",
  sl.annotateFunction(function (_self, _repeats) {
    /* Statements */
    let _repeat = 1n;
    return _FunctionStream_2(
      sl.annotateFunction(function () {
        /* Statements */
        let _nextItem = _next_1(_self);
        _ifTrue_2(
          _ampersand_2(
            _isNil_1(_nextItem),
            sl.annotateFunction(function () {
              /* Statements */
              return _lessThanSign_2(_repeat, _repeats);
            }, []),
          ),
          sl.annotateFunction(function () {
            /* Statements */
            _resetInPlace_1(_self);
            _repeat = _plusSign_2(_repeat, 1n);
            return _nextItem = _next_1(_self);
          }, []),
        );
        return _nextItem;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        _resetInPlace_1(_self);
        return _repeat = 1n;
      }, []),
    );
  }, ["self", "repeats"]),
], [
  ["round"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCWFuT2JqZWN0LmFkYXB0VG9TdHJlYW1BbmRBcHBseShzZWxmLCByb3VuZC8yKQoJfQ==",
  sl.annotateFunction(function (_self, _anObject) {
    /* Statements */
    return _adaptToStreamAndApply_3(_anObject, _self, _round_2);
  }, ["self", "anObject"]),
], [
  ["round"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5yb3VuZCgxTCkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _round_2(_self, 1n);
  }, ["self"]),
], [
  ["scan"],
  ["input", "aFunction/2"],
  "eyA6aW5wdXQgOmFGdW5jdGlvbi8yIHwKCQlsZXQgejEgPSBpbnB1dC5uZXh0OwoJCUZ1bmN0aW9uU3RyZWFtIHsKCQkJbGV0IHoyID0gaW5wdXQubmV4dDsKCQkJejEuaXNOaWwuaWYgewoJCQkJbmlsCgkJCX0gewoJCQkJbGV0IGFuc3dlciA9IHoxOwoJCQkJejIuaXNOaWwuaWYgewoJCQkJCXoxIDo9IG5pbAoJCQkJfSB7CgkJCQkJejEgOj0gYUZ1bmN0aW9uKHoxLCB6MikKCQkJCX07CgkJCQlhbnN3ZXIKCQkJfQoJCX0gewoJCQlpbnB1dC5yZXNldCE7CgkJCXoxIDo9IGlucHV0Lm5leHQKCQl9Cgl9",
  sl.annotateFunction(function (_input, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _input, _aFunction_2",
    ); /* Statements */
    let _z1 = _next_1(_input);
    return _FunctionStream_2(
      sl.annotateFunction(function () {
        /* Statements */
        let _z2 = _next_1(_input);
        return _if_3(
          _isNil_1(_z1),
          sl.annotateFunction(function () {
            /* Statements */
            return null;
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            let _answer = _z1;
            _if_3(
              _isNil_1(_z2),
              sl.annotateFunction(function () {
                /* Statements */
                return _z1 = null;
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                return _z1 = _aFunction_2(_z1, _z2);
              }, []),
            );
            return _answer;
          }, []),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        _resetInPlace_1(_input);
        return _z1 = _next_1(_input);
      }, []),
    );
  }, ["input", "aFunction/2"]),
], [
  ["select"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCUZ1bmN0aW9uU3RyZWFtIHsKCQkJbGV0IG5leHRJdGVtID0gc2VsZi5uZXh0OwoJCQl7CgkJCQluZXh0SXRlbS5pc05pbCB8IHsKCQkJCQlhRnVuY3Rpb24obmV4dEl0ZW0pCgkJCQl9CgkJCX0ud2hpbGVGYWxzZSB7CgkJCQluZXh0SXRlbSA6PSBzZWxmLm5leHQKCQkJfTsKCQkJbmV4dEl0ZW0KCQl9IHsKCQkJc2VsZi5yZXNldCEKCQl9Cgl9",
  sl.annotateFunction(function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    ); /* Statements */
    return _FunctionStream_2(
      sl.annotateFunction(function () {
        /* Statements */
        let _nextItem = _next_1(_self);
        _whileFalse_2(
          sl.annotateFunction(function () {
            /* Statements */
            return _verticalLine_2(
              _isNil_1(_nextItem),
              sl.annotateFunction(function () {
                /* Statements */
                return _aFunction_1(_nextItem);
              }, []),
            );
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _nextItem = _next_1(_self);
          }, []),
        );
        return _nextItem;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _resetInPlace_1(_self);
      }, []),
    );
  }, ["self", "aFunction/1"]),
], [
  ["subtract", "hyphenMinus"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCWFuT2JqZWN0LmFkYXB0VG9TdHJlYW1BbmRBcHBseShzZWxmLCAtKQoJfQ==",
  sl.annotateFunction(function (_self, _anObject) {
    /* Statements */
    return _adaptToStreamAndApply_3(_anObject, _self, _hyphenMinus_2);
  }, ["self", "anObject"]),
], [
  ["take"],
  ["self", "limit"],
  "eyA6c2VsZiA6bGltaXQgfAoJCWxldCBjb3VudCA9IDFMOwoJCUZ1bmN0aW9uU3RyZWFtIHsKCQkJKGNvdW50ID4gbGltaXQpLmlmIHsKCQkJCW5pbAoJCQl9IHsKCQkJCWNvdW50IDo9IGNvdW50ICsgMUw7CgkJCQlzZWxmLm5leHQKCQkJfQoJCX0gewoJCQljb3VudCA6PSAxTDsKCQkJc2VsZi5yZXNldCEKCQl9Cgl9",
  sl.annotateFunction(function (_self, _limit) {
    /* Statements */
    let _count = 1n;
    return _FunctionStream_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _greaterThanSign_2(_count, _limit),
          sl.annotateFunction(function () {
            /* Statements */
            return null;
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            _count = _plusSign_2(_count, 1n);
            return _next_1(_self);
          }, []),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        _count = 1n;
        return _resetInPlace_1(_self);
      }, []),
    );
  }, ["self", "limit"]),
], [
  ["takeWhile"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCUZ1bmN0aW9uU3RyZWFtIHsKCQkJbGV0IGFuc3dlciA9IHNlbGYubmV4dDsKCQkJYUZ1bmN0aW9uKGFuc3dlcikuaWYgewoJCQkJYW5zd2VyCgkJCX0gewoJCQkJbmlsCgkJCX0KCQl9IHsKCQkJc2VsZi5yZXNldCEKCQl9Cgl9",
  sl.annotateFunction(function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    ); /* Statements */
    return _FunctionStream_2(
      sl.annotateFunction(function () {
        /* Statements */
        let _answer = _next_1(_self);
        return _if_3(
          _aFunction_1(_answer),
          sl.annotateFunction(function () {
            /* Statements */
            return _answer;
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return null;
          }, []),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _resetInPlace_1(_self);
      }, []),
    );
  }, ["self", "aFunction/1"]),
], [
  ["times", "asterisk"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCWFuT2JqZWN0LmFkYXB0VG9TdHJlYW1BbmRBcHBseShzZWxmLCAqKQoJfQ==",
  sl.annotateFunction(function (_self, _anObject) {
    /* Statements */
    return _adaptToStreamAndApply_3(_anObject, _self, _asterisk_2);
  }, ["self", "anObject"]),
], [
  ["withCollect"],
  ["self", "aStream", "aFunction/2"],
  "eyA6c2VsZiA6YVN0cmVhbSA6YUZ1bmN0aW9uLzIgfAoJCUZ1bmN0aW9uU3RyZWFtIHsKCQkJbGV0IHNlbGZOZXh0ID0gc2VsZi5uZXh0OwoJCQlsZXQgYVN0cmVhbU5leHQgPSBhU3RyZWFtLm5leHQ7CgkJCShzZWxmTmV4dC5pc05pbCB8IHsKCQkJCWFTdHJlYW1OZXh0LmlzTmlsCgkJCX0pLmlmIHsKCQkJCW5pbAoJCQl9IHsKCQkJCWFGdW5jdGlvbihzZWxmTmV4dCwgYVN0cmVhbU5leHQpCgkJCX0KCQl9IHsKCQkJc2VsZi5yZXNldCE7CgkJCWFTdHJlYW0ucmVzZXQhCgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _aStream, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _aStream, _aFunction_2",
    ); /* Statements */
    return _FunctionStream_2(
      sl.annotateFunction(function () {
        /* Statements */
        let _selfNext = _next_1(_self);
        let _aStreamNext = _next_1(_aStream);
        return _if_3(
          _verticalLine_2(
            _isNil_1(_selfNext),
            sl.annotateFunction(function () {
              /* Statements */
              return _isNil_1(_aStreamNext);
            }, []),
          ),
          sl.annotateFunction(function () {
            /* Statements */
            return null;
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _aFunction_2(_selfNext, _aStreamNext);
          }, []),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        _resetInPlace_1(_self);
        return _resetInPlace_1(_aStream);
      }, []),
    );
  }, ["self", "aStream", "aFunction/2"]),
], [
  ["withWithCollect"],
  ["self", "aStream", "anotherStream", "aFunction/3"],
  "eyA6c2VsZiA6YVN0cmVhbSA6YW5vdGhlclN0cmVhbSA6YUZ1bmN0aW9uLzMgfAoJCUZ1bmN0aW9uU3RyZWFtIHsKCQkJbGV0IHNlbGZOZXh0ID0gc2VsZi5uZXh0OwoJCQlsZXQgYVN0cmVhbU5leHQgPSBhU3RyZWFtLm5leHQ7CgkJCWxldCBhbm90aGVyU3RyZWFtTmV4dCA9IGFub3RoZXJTdHJlYW0ubmV4dDsKCQkJKHNlbGZOZXh0LmlzTmlsIHwgewoJCQkJYVN0cmVhbU5leHQuaXNOaWwgfCB7CgkJCQkJYW5vdGhlclN0cmVhbU5leHQuaXNOaWwKCQkJCX0KCQkJfSkuaWYgewoJCQkJbmlsCgkJCX0gewoJCQkJYUZ1bmN0aW9uKHNlbGZOZXh0LCBhU3RyZWFtTmV4dCwgYW5vdGhlclN0cmVhbU5leHQpCgkJCX0KCQl9IHsKCQkJc2VsZi5yZXNldCE7CgkJCWFTdHJlYW0ucmVzZXQhOwoJCQlhbm90aGVyU3RyZWFtLnJlc2V0IQoJCX0KCX0=",
  sl.annotateFunction(function (_self, _aStream, _anotherStream, _aFunction_3) {
    sl.splArityCheck(
      _aFunction_3,
      3,
      "Function definition: _self, _aStream, _anotherStream, _aFunction_3",
    ); /* Statements */
    return _FunctionStream_2(
      sl.annotateFunction(function () {
        /* Statements */
        let _selfNext = _next_1(_self);
        let _aStreamNext = _next_1(_aStream);
        let _anotherStreamNext = _next_1(_anotherStream);
        return _if_3(
          _verticalLine_2(
            _isNil_1(_selfNext),
            sl.annotateFunction(function () {
              /* Statements */
              return _verticalLine_2(
                _isNil_1(_aStreamNext),
                sl.annotateFunction(function () {
                  /* Statements */
                  return _isNil_1(_anotherStreamNext);
                }, []),
              );
            }, []),
          ),
          sl.annotateFunction(function () {
            /* Statements */
            return null;
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _aFunction_3(_selfNext, _aStreamNext, _anotherStreamNext);
          }, []),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        _resetInPlace_1(_self);
        _resetInPlace_1(_aStream);
        return _resetInPlace_1(_anotherStream);
      }, []),
    );
  }, ["self", "aStream", "anotherStream", "aFunction/3"]),
]]);
_declareMethodList_3(["@Number"], "FunctionStream", [[
  ["adaptToStreamAndApply"],
  ["self", "aStream", "aFunction/2"],
  "eyA6c2VsZiA6YVN0cmVhbSA6YUZ1bmN0aW9uLzIgfAoJCWFTdHJlYW0uY29sbGVjdCB7IDplYWNoIHwKCQkJYUZ1bmN0aW9uKGVhY2gsIHNlbGYpCgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _aStream, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _aStream, _aFunction_2",
    ); /* Statements */
    return _collect_2(
      _aStream,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _aFunction_2(_each, _self);
      }, ["each"]),
    );
  }, ["self", "aStream", "aFunction/2"]),
]]);
