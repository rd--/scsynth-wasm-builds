/*  Requires: FunctionStream  */

_declareMethodList_3(["@Object"], "Ls", [[
  ["lsCons"],
  ["anObject", "aStream"],
  "eyA6YW5PYmplY3QgOmFTdHJlYW0gfAoJCWxzQ2F0KFtsc09uY2UoYW5PYmplY3QpLCBhU3RyZWFtXSkKCX0=",
  sl.annotateFunction(function (_anObject, _aStream) {
    /* Statements */
    return _lsCat_1([_lsOnce_1(_anObject), _aStream]);
  }, ["anObject", "aStream"]),
], [
  ["lsConstant"],
  ["anObject"],
  "eyA6YW5PYmplY3QgfAoJCWxzRm9yZXZlcihhbk9iamVjdCkKCX0=",
  sl.annotateFunction(function (_anObject) {
    /* Statements */
    return _lsForever_1(_anObject);
  }, ["anObject"]),
], [
  ["lsForever"],
  ["anObject"],
  "eyA6YW5PYmplY3QgfAoJCUZ1bmN0aW9uU3RyZWFtIHsKCQkJYW5PYmplY3QKCQl9IHsKCQl9Cgl9",
  sl.annotateFunction(function (_anObject) {
    /* Statements */
    return _FunctionStream_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _anObject;
      }, []),
      sl.annotateFunction(function () {
      }, []),
    );
  }, ["anObject"]),
], [
  ["lsOnce"],
  ["anObject"],
  "eyA6YW5PYmplY3QgfAoJCVN0cmVhbVthbk9iamVjdF0KCX0=",
  sl.annotateFunction(function (_anObject) {
    /* Statements */
    return _Stream_1([_anObject]);
  }, ["anObject"]),
]]);
_declareMethodList_3(["Function"], "Ls", [[
  ["lsUnfold"],
  ["aFunction/1", "start"],
  "eyA6YUZ1bmN0aW9uLzEgOnN0YXJ0IHwKCQlsZXQgbmV4dEl0ZW0gPSBzdGFydDsKCQlGdW5jdGlvblN0cmVhbSB7CgkJCWxldCBhbnN3ZXIgPSBuZXh0SXRlbTsKCQkJbmV4dEl0ZW0gOj0gYUZ1bmN0aW9uKG5leHRJdGVtKTsKCQkJYW5zd2VyCgkJfSB7CgkJCW5leHRJdGVtIDo9IHN0YXJ0CgkJfQoJfQ==",
  sl.annotateFunction(function (_aFunction_1, _start) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _aFunction_1, _start",
    ); /* Statements */
    let _nextItem = _start;
    return _FunctionStream_2(
      sl.annotateFunction(function () {
        /* Statements */
        let _answer = _nextItem;
        _nextItem = _aFunction_1(_nextItem);
        return _answer;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _nextItem = _start;
      }, []),
    );
  }, ["aFunction/1", "start"]),
], [
  ["lsUnfold"],
  ["aFunction/1", "start", "length"],
  "eyA6YUZ1bmN0aW9uLzEgOnN0YXJ0IDpsZW5ndGggfAoJCWxzVW5mb2xkKGFGdW5jdGlvbi8xLCBzdGFydCkudGFrZShsZW5ndGgpCgl9",
  sl.annotateFunction(function (_aFunction_1, _start, _length) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _aFunction_1, _start, _length",
    ); /* Statements */
    return _take_2(_lsUnfold_2(_aFunction_1, _start), _length);
  }, ["aFunction/1", "start", "length"]),
]]);
_declareMethodList_3(["Integer", "@SmallInteger"], "Ls", [[
  ["lsFin"],
  ["count", "input"],
  "eyA6Y291bnQgOmlucHV0IHwKCQlpbnB1dC50YWtlKGNvdW50KQoJfQ==",
  sl.annotateFunction(function (_count, _input) {
    /* Statements */
    return _take_2(_input, _count);
  }, ["count", "input"]),
]]);
_declareMethodList_3(["@Number"], "Ls", [[
  ["lsGeom"],
  ["start", "grow", "length"],
  "eyA6c3RhcnQgOmdyb3cgOmxlbmd0aCB8CgkJbHNVbmZvbGQoeyA6ZWFjaCB8IGVhY2ggKiBncm93IH0sIHN0YXJ0LCBsZW5ndGgpCgl9",
  sl.annotateFunction(function (_start, _grow, _length) {
    /* Statements */
    return _lsUnfold_3(
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _asterisk_2(_each, _grow);
      }, ["each"]),
      _start,
      _length,
    );
  }, ["start", "grow", "length"]),
], [
  ["lsSeries"],
  ["start", "step", "length"],
  "eyA6c3RhcnQgOnN0ZXAgOmxlbmd0aCB8CgkJbHNVbmZvbGQoeyA6ZWFjaCB8IGVhY2ggKyBzdGVwIH0sIHN0YXJ0LCBsZW5ndGgpCgl9",
  sl.annotateFunction(function (_start, _step, _length) {
    /* Statements */
    return _lsUnfold_3(
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _plusSign_2(_each, _step);
      }, ["each"]),
      _start,
      _length,
    );
  }, ["start", "step", "length"]),
]]);
_declareMethodList_3(["List"], "Ls", [[
  ["lsAt"],
  ["list", "indices"],
  "eyA6bGlzdCA6aW5kaWNlcyB8CgkJaW5kaWNlcy5jb2xsZWN0IHsgOmVhY2ggfAoJCQlsaXN0W2VhY2hdCgkJfQoJfQ==",
  sl.annotateFunction(function (_list, _indices) {
    /* Statements */
    return _collect_2(
      _indices,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _at_2(_list, _each);
      }, ["each"]),
    );
  }, ["list", "indices"]),
], [
  ["lsAtFold"],
  ["list", "indices"],
  "eyA6bGlzdCA6aW5kaWNlcyB8CgkJaW5kaWNlcy5jb2xsZWN0IHsgOmVhY2ggfAoJCQlsaXN0LmF0Rm9sZChlYWNoKQoJCX0KCX0=",
  sl.annotateFunction(function (_list, _indices) {
    /* Statements */
    return _collect_2(
      _indices,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _atFold_2(_list, _each);
      }, ["each"]),
    );
  }, ["list", "indices"]),
], [
  ["lsAtWrap"],
  ["list", "indices"],
  "eyA6bGlzdCA6aW5kaWNlcyB8CgkJaW5kaWNlcy5jb2xsZWN0IHsgOmVhY2ggfAoJCQlsaXN0LmF0V3JhcChlYWNoKQoJCX0KCX0=",
  sl.annotateFunction(function (_list, _indices) {
    /* Statements */
    return _collect_2(
      _indices,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _atWrap_2(_list, _each);
      }, ["each"]),
    );
  }, ["list", "indices"]),
], [
  ["lsCat"],
  ["list"],
  "eyA6bGlzdCB8CgkJbGV0IGluZGV4ID0gMTsKCQlsaXN0LmNvbGxlY3QhKGxzT25jZS8xKTsKCQlGdW5jdGlvblN0cmVhbSB7CgkJCShpbmRleCA+IGxpc3Quc2l6ZSkuaWYgewoJCQkJbmlsCgkJCX0gewoJCQkJbGV0IG5leHRJdGVtID0gbGlzdFtpbmRleF0ubmV4dDsKCQkJCXsKCQkJCQluZXh0SXRlbS5pc05pbCAmIHsKCQkJCQkJaW5kZXggPCBsaXN0LnNpemUKCQkJCQl9CgkJCQl9LndoaWxlVHJ1ZSB7CgkJCQkJaW5kZXggOj0gaW5kZXggKyAxOwoJCQkJCW5leHRJdGVtIDo9IGxpc3RbaW5kZXhdLm5leHQKCQkJCX07CgkJCQluZXh0SXRlbQoJCQl9CgkJfSB7CgkJCWxpc3QuZG8ocmVzZXQhLzEpOwoJCQlpbmRleCA6PSAxCgkJfQoJfQ==",
  sl.annotateFunction(function (_list) {
    /* Statements */
    let _index = 1n;
    _collectInPlace_2(_list, _lsOnce_1);
    return _FunctionStream_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _greaterThanSign_2(_index, _size_1(_list)),
          sl.annotateFunction(function () {
            /* Statements */
            return null;
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            let _nextItem = _next_1(_at_2(_list, _index));
            _whileTrue_2(
              sl.annotateFunction(function () {
                /* Statements */
                return _ampersand_2(
                  _isNil_1(_nextItem),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _lessThanSign_2(_index, _size_1(_list));
                  }, []),
                );
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                _index = _plusSign_2(_index, 1n);
                return _nextItem = _next_1(_at_2(_list, _index));
              }, []),
            );
            return _nextItem;
          }, []),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        _do_2(_list, _resetInPlace_1);
        return _index = 1n;
      }, []),
    );
  }, ["list"]),
], [
  ["lsCyc"],
  ["list"],
  "eyA6bGlzdCB8CgkJbHNTZXEobGlzdCwgSW5maW5pdHkpCgl9",
  sl.annotateFunction(function (_list) {
    /* Statements */
    return _lsSeq_2(_list, Infinity);
  }, ["list"]),
], [
  ["lsLace"],
  ["list"],
  "eyA6bGlzdCB8CgkJbGV0IGluZGV4ID0gMTsKCQlsaXN0LmNvbGxlY3QhKGxzRm9yZXZlci8xKTsKCQlGdW5jdGlvblN0cmVhbSB7CgkJCWxldCBuZXh0SXRlbSA9IGxpc3RbaW5kZXhdLm5leHQ7CgkJCShpbmRleCA+PSBsaXN0LnNpemUpLmlmIHsKCQkJCWluZGV4IDo9IDEKCQkJfSB7CgkJCQlpbmRleCA6PSBpbmRleCArIDEKCQkJfTsKCQkJbmV4dEl0ZW0KCQl9IHsKCQkJbGlzdC5kbyhyZXNldCEvMSk7CgkJCWluZGV4IDo9IDEKCQl9Cgl9",
  sl.annotateFunction(function (_list) {
    /* Statements */
    let _index = 1n;
    _collectInPlace_2(_list, _lsForever_1);
    return _FunctionStream_2(
      sl.annotateFunction(function () {
        /* Statements */
        let _nextItem = _next_1(_at_2(_list, _index));
        _if_3(
          _greaterThanSignEqualsSign_2(_index, _size_1(_list)),
          sl.annotateFunction(function () {
            /* Statements */
            return _index = 1n;
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _index = _plusSign_2(_index, 1n);
          }, []),
        );
        return _nextItem;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        _do_2(_list, _resetInPlace_1);
        return _index = 1n;
      }, []),
    );
  }, ["list"]),
], [
  ["lsLace"],
  ["list", "count"],
  "eyA6bGlzdCA6Y291bnQgfAoJCWxzTGFjZShsaXN0KS50YWtlKGNvdW50KQoJfQ==",
  sl.annotateFunction(function (_list, _count) {
    /* Statements */
    return _take_2(_lsLace_1(_list), _count);
  }, ["list", "count"]),
], [
  ["lsPermutations"],
  ["list"],
  "eyA6bGlzdCB8CgkJbGV0IGxvY2FsID0gbGlzdC5jb3B5OwoJCWxldCBuZXh0SXRlbSA9IGxvY2FsOwoJCUZ1bmN0aW9uU3RyZWFtIHsKCQkJbGV0IGFuc3dlciA9IG5leHRJdGVtLmNvcHk7CgkJCW5leHRJdGVtIDo9IGxvY2FsLm5leHRQZXJtdXRhdGlvbkxleGljb2dyYXBoaWMhOwoJCQlhbnN3ZXIKCQl9IHsKCQkJbG9jYWwgOj0gbGlzdC5jb3B5CgkJfQoJfQ==",
  sl.annotateFunction(function (_list) {
    /* Statements */
    let _local = _copy_1(_list);
    let _nextItem = _local;
    return _FunctionStream_2(
      sl.annotateFunction(function () {
        /* Statements */
        let _answer = _copy_1(_nextItem);
        _nextItem = _nextPermutationLexicographicInPlace_1(_local);
        return _answer;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _local = _copy_1(_list);
      }, []),
    );
  }, ["list"]),
], [
  ["lsRand"],
  ["list", "randomNumberGenerator"],
  "eyA6bGlzdCA6cmFuZG9tTnVtYmVyR2VuZXJhdG9yIHwKCQlGdW5jdGlvblN0cmVhbSB7CgkJCWxpc3QucmFuZG9tQ2hvaWNlKHJhbmRvbU51bWJlckdlbmVyYXRvciwgW10pCgkJfSB7CgkJfQoJfQ==",
  sl.annotateFunction(function (_list, _randomNumberGenerator) {
    /* Statements */
    return _FunctionStream_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _randomChoice_3(_list, _randomNumberGenerator, []);
      }, []),
      sl.annotateFunction(function () {
      }, []),
    );
  }, ["list", "randomNumberGenerator"]),
], [
  ["lsRand"],
  ["list", "count", "randomNumberGenerator"],
  "eyA6bGlzdCA6Y291bnQgOnJhbmRvbU51bWJlckdlbmVyYXRvciB8CgkJbHNSYW5kKGxpc3QsIHJhbmRvbU51bWJlckdlbmVyYXRvcikudGFrZShjb3VudCkKCX0=",
  sl.annotateFunction(function (_list, _count, _randomNumberGenerator) {
    /* Statements */
    return _take_2(_lsRand_2(_list, _randomNumberGenerator), _count);
  }, ["list", "count", "randomNumberGenerator"]),
], [
  ["lsSeq"],
  ["list", "repeats"],
  "eyA6bGlzdCA6cmVwZWF0cyB8CgkJbHNOKGxzQ2F0KGxpc3QpLCByZXBlYXRzKQoJfQ==",
  sl.annotateFunction(function (_list, _repeats) {
    /* Statements */
    return _lsN_2(_lsCat_1(_list), _repeats);
  }, ["list", "repeats"]),
], [
  ["lsSer"],
  ["list", "count"],
  "eyA6bGlzdCA6Y291bnQgfAoJCWxzVGFrZShsc0N5YyhsaXN0KSwgY291bnQpCgl9",
  sl.annotateFunction(function (_list, _count) {
    /* Statements */
    return _lsTake_2(_lsCyc_1(_list), _count);
  }, ["list", "count"]),
], [
  ["lsSwitch"],
  ["list", "which"],
  "eyA6bGlzdCA6d2hpY2ggfAoJCWxpc3QuY29sbGVjdCEobHNPbmNlLzEpOwoJCXdoaWNoIDo9IGxzRm9yZXZlcih3aGljaCk7CgkJbGV0IGluZGV4ID0gd2hpY2gubmV4dDsKCQlGdW5jdGlvblN0cmVhbSB7CgkJCWxldCBuZXh0SXRlbSA9IGxpc3RbaW5kZXhdLm5leHQ7CgkJCW5leHRJdGVtLmlmTmlsIHsKCQkJCWxpc3RbaW5kZXhdLnJlc2V0ITsKCQkJCWluZGV4IDo9IHdoaWNoLm5leHQ7CgkJCQluZXh0SXRlbSA6PSBsaXN0W2luZGV4XS5uZXh0CgkJCX07CgkJCW5leHRJdGVtCgkJfSB7CgkJCWxpc3QuZG8ocmVzZXQhLzEpOwoJCQl3aGljaC5yZXNldCEKCQl9Cgl9",
  sl.annotateFunction(function (_list, _which) {
    /* Statements */
    _collectInPlace_2(_list, _lsOnce_1);
    _which = _lsForever_1(_which);
    let _index = _next_1(_which);
    return _FunctionStream_2(
      sl.annotateFunction(function () {
        /* Statements */
        let _nextItem = _next_1(_at_2(_list, _index));
        _ifNil_2(
          _nextItem,
          sl.annotateFunction(function () {
            /* Statements */
            _resetInPlace_1(_at_2(_list, _index));
            _index = _next_1(_which);
            return _nextItem = _next_1(_at_2(_list, _index));
          }, []),
        );
        return _nextItem;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        _do_2(_list, _resetInPlace_1);
        return _resetInPlace_1(_which);
      }, []),
    );
  }, ["list", "which"]),
], [
  ["lsSwitch1"],
  ["list", "which"],
  "eyA6bGlzdCA6d2hpY2ggfAoJCWxpc3QuY29sbGVjdCEobHNGb3JldmVyLzEpOwoJCXdoaWNoIDo9IGxzRm9yZXZlcih3aGljaCk7CgkJRnVuY3Rpb25TdHJlYW0gewoJCQlsaXN0W3doaWNoLm5leHRdLm5leHQKCQl9IHsKCQkJbGlzdC5kbyhyZXNldCEvMSk7CgkJCXdoaWNoLnJlc2V0IQoJCX0KCX0=",
  sl.annotateFunction(function (_list, _which) {
    /* Statements */
    _collectInPlace_2(_list, _lsForever_1);
    _which = _lsForever_1(_which);
    return _FunctionStream_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _next_1(_at_2(_list, _next_1(_which)));
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        _do_2(_list, _resetInPlace_1);
        return _resetInPlace_1(_which);
      }, []),
    );
  }, ["list", "which"]),
], [
  ["lsTuple"],
  ["list", "repeats"],
  "eyA6bGlzdCA6cmVwZWF0cyB8CgkJbGV0IGNvdW50ID0gcmVwZWF0czsKCQlsaXN0LmNvbGxlY3QhKGxzT25jZS8xKTsKCQlGdW5jdGlvblN0cmVhbSB7CgkJCShjb3VudCA8PSAwKS5pZiB7CgkJCQluaWwKCQkJfSB7CgkJCQlsZXQgbmV4dExpc3QgPSBsaXN0LmNvbGxlY3QobmV4dC8xKTsKCQkJCW5leHRMaXN0LmFueVNhdGlzZnkoaXNOaWwvMSkuaWZUcnVlIHsKCQkJCQljb3VudCA6PSBjb3VudCAtIDE7CgkJCQkJbGlzdC5kbyhyZXNldCEvMSk7CgkJCQkJbmV4dExpc3QgOj0gbGlzdC5jb2xsZWN0KG5leHQvMSkKCQkJCX07CgkJCQluZXh0TGlzdAoJCQl9CgkJfSB7CgkJCWxpc3QuZG8ocmVzZXQhLzEpOwoJCQljb3VudCA6PSByZXBlYXRzCgkJfQoJfQ==",
  sl.annotateFunction(function (_list, _repeats) {
    /* Statements */
    let _count = _repeats;
    _collectInPlace_2(_list, _lsOnce_1);
    return _FunctionStream_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _lessThanSignEqualsSign_2(_count, 0n),
          sl.annotateFunction(function () {
            /* Statements */
            return null;
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            let _nextList = _collect_2(_list, _next_1);
            _ifTrue_2(
              _anySatisfy_2(_nextList, _isNil_1),
              sl.annotateFunction(function () {
                /* Statements */
                _count = _hyphenMinus_2(_count, 1n);
                _do_2(_list, _resetInPlace_1);
                return _nextList = _collect_2(_list, _next_1);
              }, []),
            );
            return _nextList;
          }, []),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        _do_2(_list, _resetInPlace_1);
        return _count = _repeats;
      }, []),
    );
  }, ["list", "repeats"]),
], [
  ["lsWalk"],
  ["list", "steps"],
  "eyA6bGlzdCA6c3RlcHMgfAoJCWxzQXRGb2xkKGxpc3QsIGxzQWNjdW0obHNDb25zdGFudChzdGVwcykpKQoJfQ==",
  sl.annotateFunction(function (_list, _steps) {
    /* Statements */
    return _lsAtFold_2(_list, _lsAccum_1(_lsConstant_1(_steps)));
  }, ["list", "steps"]),
], [
  ["lsXRand"],
  ["list", "randomNumberGenerator"],
  "eyA6bGlzdCA6cmFuZG9tTnVtYmVyR2VuZXJhdG9yIHwKCQlsc1JlbUR1cChsc1JhbmQobGlzdCwgcmFuZG9tTnVtYmVyR2VuZXJhdG9yKSkKCX0=",
  sl.annotateFunction(function (_list, _randomNumberGenerator) {
    /* Statements */
    return _lsRemDup_1(_lsRand_2(_list, _randomNumberGenerator));
  }, ["list", "randomNumberGenerator"]),
], [
  ["lsXRand"],
  ["list", "count", "randomNumberGenerator"],
  "eyA6bGlzdCA6Y291bnQgOnJhbmRvbU51bWJlckdlbmVyYXRvciB8CgkJbHNYUmFuZChsaXN0LCByYW5kb21OdW1iZXJHZW5lcmF0b3IpLnRha2UoY291bnQpCgl9",
  sl.annotateFunction(function (_list, _count, _randomNumberGenerator) {
    /* Statements */
    return _take_2(_lsXRand_2(_list, _randomNumberGenerator), _count);
  }, ["list", "count", "randomNumberGenerator"]),
]]);
_declareMethodList_3(["@Stream"], "Ls", [[
  ["lsAccum"],
  ["input"],
  "eyA6aW5wdXQgfAoJCWxzU2NhbihpbnB1dCwgKykKCX0=",
  sl.annotateFunction(function (_input) {
    /* Statements */
    return _lsScan_2(_input, _plusSign_2);
  }, ["input"]),
], [
  ["lsAdjacent"],
  ["input", "aFunction/2"],
  "eyA6aW5wdXQgOmFGdW5jdGlvbi8yIHwKCQlsZXQgcHJldmlvdXNJdGVtID0gaW5wdXQubmV4dDsKCQlGdW5jdGlvblN0cmVhbSB7CgkJCWxldCBuZXh0SXRlbSA9IGlucHV0Lm5leHQ7CgkJCW5leHRJdGVtLmlzTmlsLmlmIHsKCQkJCW5pbAoJCQl9IHsKCQkJCWxldCBhbnN3ZXIgPSBhRnVuY3Rpb24ocHJldmlvdXNJdGVtLCBuZXh0SXRlbSk7CgkJCQlwcmV2aW91c0l0ZW0gOj0gbmV4dEl0ZW07CgkJCQlhbnN3ZXIKCQkJfQoJCX0gewoJCQlpbnB1dC5yZXNldCE7CgkJCXByZXZpb3VzSXRlbSA6PSBpbnB1dC5uZXh0CgkJfQoJfQ==",
  sl.annotateFunction(function (_input, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _input, _aFunction_2",
    ); /* Statements */
    let _previousItem = _next_1(_input);
    return _FunctionStream_2(
      sl.annotateFunction(function () {
        /* Statements */
        let _nextItem = _next_1(_input);
        return _if_3(
          _isNil_1(_nextItem),
          sl.annotateFunction(function () {
            /* Statements */
            return null;
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            let _answer = _aFunction_2(_previousItem, _nextItem);
            _previousItem = _nextItem;
            return _answer;
          }, []),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        _resetInPlace_1(_input);
        return _previousItem = _next_1(_input);
      }, []),
    );
  }, ["input", "aFunction/2"]),
], [
  ["lsClump"],
  ["input", "size"],
  "eyA6aW5wdXQgOnNpemUgfAoJCXNpemUgOj0gbHNGb3JldmVyKHNpemUpOwoJCUZ1bmN0aW9uU3RyZWFtIHsKCQkJbGV0IGFuc3dlciA9IGlucHV0Lm5leHRPclVwVG9FbmQoc2l6ZS5uZXh0KTsKCQkJYW5zd2VyLmlzRW1wdHkuaWYgewoJCQkJbmlsCgkJCX0gewoJCQkJYW5zd2VyCgkJCX0KCQl9IHsKCQkJaW5wdXQucmVzZXQhOwoJCQlzaXplLnJlc2V0IQoJCX0KCX0=",
  sl.annotateFunction(function (_input, _size) {
    /* Statements */
    _size = _lsForever_1(_size);
    return _FunctionStream_2(
      sl.annotateFunction(function () {
        /* Statements */
        let _answer = _nextOrUpToEnd_2(_input, _next_1(_size));
        return _if_3(
          _isEmpty_1(_answer),
          sl.annotateFunction(function () {
            /* Statements */
            return null;
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _answer;
          }, []),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        _resetInPlace_1(_input);
        return _resetInPlace_1(_size);
      }, []),
    );
  }, ["input", "size"]),
], [
  ["lsClutch"],
  ["input", "latch", "initialValue"],
  "eyA6aW5wdXQgOmxhdGNoIDppbml0aWFsVmFsdWUgfAoJCWxldCBwcmV2aW91cyA9IGluaXRpYWxWYWx1ZTsKCQlGdW5jdGlvblN0cmVhbSB7CgkJCWxhdGNoLm5leHQuQm9vbGVhbi5pZlRydWUgewoJCQkJcHJldmlvdXMgOj0gaW5wdXQubmV4dAoJCQl9OwoJCQlwcmV2aW91cwoJCX0gewoJCQlpbnB1dC5yZXNldCE7CgkJCWxhdGNoLnJlc2V0IQoJCX0KCX0=",
  sl.annotateFunction(function (_input, _latch, _initialValue) {
    /* Statements */
    let _previous = _initialValue;
    return _FunctionStream_2(
      sl.annotateFunction(function () {
        /* Statements */
        _ifTrue_2(
          _Boolean_1(_next_1(_latch)),
          sl.annotateFunction(function () {
            /* Statements */
            return _previous = _next_1(_input);
          }, []),
        );
        return _previous;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        _resetInPlace_1(_input);
        return _resetInPlace_1(_latch);
      }, []),
    );
  }, ["input", "latch", "initialValue"]),
], [
  ["lsCollect"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCXNlbGYuY29sbGVjdChhRnVuY3Rpb24vMSkKCX0=",
  sl.annotateFunction(function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    ); /* Statements */
    return _collect_2(_self, _aFunction_1);
  }, ["self", "aFunction/1"]),
], [
  ["lsConstant"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _self;
  }, ["self"]),
], [
  ["lsDiff"],
  ["input"],
  "eyA6aW5wdXQgfAoJCWxzQWRqYWNlbnQoaW5wdXQsIC0uc3dhcCkKCX0=",
  sl.annotateFunction(function (_input) {
    /* Statements */
    return _lsAdjacent_2(_input, _swap_1(_hyphenMinus_2));
  }, ["input"]),
], [
  ["lsDrop"],
  ["self", "anInteger"],
  "eyA6c2VsZiA6YW5JbnRlZ2VyIHwKCQlzZWxmLmRyb3AoYW5JbnRlZ2VyKQoJfQ==",
  sl.annotateFunction(function (_self, _anInteger) {
    /* Statements */
    return _drop_2(_self, _anInteger);
  }, ["self", "anInteger"]),
], [
  ["lsDupEach"],
  ["input", "repeats"],
  "eyA6aW5wdXQgOnJlcGVhdHMgfAoJCWlucHV0LmR1cGxpY2F0ZUVhY2gobHNGb3JldmVyKHJlcGVhdHMpKQoJfQ==",
  sl.annotateFunction(function (_input, _repeats) {
    /* Statements */
    return _duplicateEach_2(_input, _lsForever_1(_repeats));
  }, ["input", "repeats"]),
], [
  ["lsFold"],
  ["input", "aFunction/2"],
  "eyA6aW5wdXQgOmFGdW5jdGlvbi8yIHwKCQlsc0xhc3QobHNTY2FuKGlucHV0LCBhRnVuY3Rpb24vMikpCgl9",
  sl.annotateFunction(function (_input, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _input, _aFunction_2",
    ); /* Statements */
    return _lsLast_1(_lsScan_2(_input, _aFunction_2));
  }, ["input", "aFunction/2"]),
], [
  ["lsForever"],
  ["input"],
  "eyA6aW5wdXQgfAoJCWxzTihpbnB1dCwgSW5maW5pdHkpCgl9",
  sl.annotateFunction(function (_input) {
    /* Statements */
    return _lsN_2(_input, Infinity);
  }, ["input"]),
], [
  ["lsLast"],
  ["input"],
  "eyA6aW5wdXQgfAoJCWxldCBhbnN3ZXIgPSBpbnB1dC5uZXh0OwoJCWxldCBuZXh0SXRlbSA9IG5pbDsKCQl7CgkJCW5leHRJdGVtIDo9IGlucHV0Lm5leHQ7CgkJCW5leHRJdGVtLmlzTm90TmlsCgkJfS53aGlsZVRydWUgewoJCQlhbnN3ZXIgOj0gbmV4dEl0ZW0KCQl9OwoJCWFuc3dlcgoJfQ==",
  sl.annotateFunction(function (_input) {
    /* Statements */
    let _answer = _next_1(_input);
    let _nextItem = null;
    _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        _nextItem = _next_1(_input);
        return _isNotNil_1(_nextItem);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _answer = _nextItem;
      }, []),
    );
    return _answer;
  }, ["input"]),
], [
  ["lsN"],
  ["input", "repeats"],
  "eyA6aW5wdXQgOnJlcGVhdHMgfAoJCWlucHV0LnJlcGVhdChyZXBlYXRzKQoJfQ==",
  sl.annotateFunction(function (_input, _repeats) {
    /* Statements */
    return _repeat_2(_input, _repeats);
  }, ["input", "repeats"]),
], [
  ["lsOnce"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _self;
  }, ["self"]),
], [
  ["lsRemDup"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5yZW1vdmVTdWNjZXNpdmVEdXBsaWNhdGVzCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _removeSuccesiveDuplicates_1(_self);
  }, ["self"]),
], [
  ["lsScan"],
  ["input", "aFunction/2"],
  "eyA6aW5wdXQgOmFGdW5jdGlvbi8yIHwKCQlpbnB1dC5zY2FuKGFGdW5jdGlvbi8yKQoJfQ==",
  sl.annotateFunction(function (_input, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _input, _aFunction_2",
    ); /* Statements */
    return _scan_2(_input, _aFunction_2);
  }, ["input", "aFunction/2"]),
], [
  ["lsSlidingWindows"],
  ["input", "windowSize", "stepSize"],
  "eyA6aW5wdXQgOndpbmRvd1NpemUgOnN0ZXBTaXplIHwKCQlsZXQgb3ZlcmxhcCA9ICh3aW5kb3dTaXplIC0gc3RlcFNpemUpLm1heCgwKTsKCQlsZXQgcmVxdWlyZSA9IHdpbmRvd1NpemUgLSBvdmVybGFwOwoJCWxldCBza2lwU2l6ZSA9IChzdGVwU2l6ZSAtIHdpbmRvd1NpemUpLm1heCgwKTsKCQlsZXQgd2luZG93ID0gaW5wdXQubmV4dChvdmVybGFwKTsKCQlGdW5jdGlvblN0cmVhbSB7CgkJCWxldCBjdXJyZW50ID0gaW5wdXQubmV4dE9yVXBUb0VuZChyZXF1aXJlKTsKCQkJKGN1cnJlbnQuc2l6ZSAhPSByZXF1aXJlKS5pZiB7CgkJCQluaWwKCQkJfSB7CgkJCQlsZXQgYW5zd2VyID0gd2luZG93ICsrIGN1cnJlbnQ7CgkJCQkoc2tpcFNpemUgPiAwKS5pZlRydWUgewoJCQkJCWlucHV0Lm5leHQoc2tpcFNpemUpCgkJCQl9OwoJCQkJd2luZG93LmFkZEFsbCEoY3VycmVudCk7CgkJCQl3aW5kb3cucmVtb3ZlRmlyc3QhKHJlcXVpcmUpOwoJCQkJYW5zd2VyCgkJCX0KCQl9IHsKCQkJaW5wdXQucmVzZXQhOwoJCQl3aW5kb3cgOj0gaW5wdXQubmV4dChvdmVybGFwKQoJCX0KCX0=",
  sl.annotateFunction(function (_input, _windowSize, _stepSize) {
    /* Statements */
    let _overlap = _max_2(_hyphenMinus_2(_windowSize, _stepSize), 0n);
    let _require = _hyphenMinus_2(_windowSize, _overlap);
    let _skipSize = _max_2(_hyphenMinus_2(_stepSize, _windowSize), 0n);
    let _window = _next_2(_input, _overlap);
    return _FunctionStream_2(
      sl.annotateFunction(function () {
        /* Statements */
        let _current = _nextOrUpToEnd_2(_input, _require);
        return _if_3(
          _exclamationMarkEqualsSign_2(_size_1(_current), _require),
          sl.annotateFunction(function () {
            /* Statements */
            return null;
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            let _answer = _plusSignPlusSign_2(_window, _current);
            _ifTrue_2(
              _greaterThanSign_2(_skipSize, 0n),
              sl.annotateFunction(function () {
                /* Statements */
                return _next_2(_input, _skipSize);
              }, []),
            );
            _addAllInPlace_2(_window, _current);
            _removeFirstInPlace_2(_window, _require);
            return _answer;
          }, []),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        _resetInPlace_1(_input);
        return _window = _next_2(_input, _overlap);
      }, []),
    );
  }, ["input", "windowSize", "stepSize"]),
], [
  ["lsTake"],
  ["input", "anInteger"],
  "eyA6aW5wdXQgOmFuSW50ZWdlciB8CgkJaW5wdXQudGFrZShhbkludGVnZXIpCgl9",
  sl.annotateFunction(function (_input, _anInteger) {
    /* Statements */
    return _take_2(_input, _anInteger);
  }, ["input", "anInteger"]),
], [
  ["lsTrace"],
  ["input"],
  "eyA6aW5wdXQgfAoJCWlucHV0LmNvbGxlY3QgeyA6ZWFjaCB8CgkJCWVhY2gucHJpbnRMaW5lOwoJCQllYWNoCgkJfQoJfQ==",
  sl.annotateFunction(function (_input) {
    /* Statements */
    return _collect_2(
      _input,
      sl.annotateFunction(function (_each) {
        /* Statements */
        _printLine_1(_each);
        return _each;
      }, ["each"]),
    );
  }, ["input"]),
], [
  ["play"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGFic29sdXRlVGltZSA9IHN5c3RlbS5hYnNvbHV0ZVRpbWU7CgkJbGV0IHNlc3Npb25UaW1lID0gc3lzdGVtLnNlc3Npb25UaW1lOwoJCWxldCB0aW1lRGlmZmVyZW5jZSA9IGFic29sdXRlVGltZSAtIHNlc3Npb25UaW1lOwoJCXsgOmN1cnJlbnRUaW1lIHwKCQkJbGV0IG5leHRFdmVudCA9IHNlbGYubmV4dDsKCQkJbmV4dEV2ZW50LmlmTmlsIHsKCQkJCW5pbAoJCQl9IHsKCQkJCWxldCBkdXIgPSBuZXh0RXZlbnRbJ2R1ciddOwoJCQkJbGV0IGV2ZW50cyA9IG5leHRFdmVudC5tdWx0aXBsZUNoYW5uZWxFeHBhbmQ7CgkJCQlsZXQgcGFja2V0cyA9IGV2ZW50cy5jb2xsZWN0Q2F0ZW5hdGUgeyA6ZWFjaCB8CgkJCQkJZWFjaC5hc1BhdHRlcm5FdmVudE1lc3NhZ2VzKGN1cnJlbnRUaW1lICsgdGltZURpZmZlcmVuY2UpCgkJCQl9OwoJCQkJcGFja2V0cy5kbyB7IDplYWNoIHwKCQkJCQlzeXN0ZW0uc2NTeW50aC5zZW5kT3NjKGVhY2gpCgkJCQl9OwoJCQkJZHVyCgkJCX0KCQl9LnNjaGVkdWxlCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _absoluteTime = _absoluteTime_1(_system);
    let _sessionTime = _sessionTime_1(_system);
    let _timeDifference = _hyphenMinus_2(_absoluteTime, _sessionTime);
    return _schedule_1(sl.annotateFunction(function (_currentTime) {
      /* Statements */
      let _nextEvent = _next_1(_self);
      return _ifNil_3(
        _nextEvent,
        sl.annotateFunction(function () {
          /* Statements */
          return null;
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          let _dur = _at_2(_nextEvent, "dur");
          let _events = _multipleChannelExpand_1(_nextEvent);
          let _packets = _collectCatenate_2(
            _events,
            sl.annotateFunction(function (_each) {
              /* Statements */
              return _asPatternEventMessages_2(
                _each,
                _plusSign_2(_currentTime, _timeDifference),
              );
            }, ["each"]),
          );
          _do_2(
            _packets,
            sl.annotateFunction(function (_each) {
              /* Statements */
              return _sendOsc_2(_scSynth_1(_system), _each);
            }, ["each"]),
          );
          return _dur;
        }, []),
      );
    }, ["currentTime"]));
  }, ["self"]),
]]);
_declareMethodList_3(["Record"], "Ls", [[
  ["asPatternEventMessages"],
  ["self", "currentTime"],
  "eyA6c2VsZiA6Y3VycmVudFRpbWUgfAoJCWxldCBsYXRlbmN5ID0gMC4yOyAvKiBQcmVmZXJlbmNlcyAqLwoJCWxldCBpbnN0cnVtZW50ID0gc2VsZlsnaW5zdHJ1bWVudCddOwoJCWxldCBzeW50aElkID0gMTAwICsgc3lzdGVtLnVuaXF1ZUlkZW50aWZpZXI7IC8qIE5vZGUgYWxsb2NhdG9yICovCgkJbGV0IGFkZEFjdGlvbiA9IDA7CgkJbGV0IHRhcmdldE5vZGUgPSAxOwoJCWxldCBzTmV3TWVzc2FnZSA9IE9zY01lc3NhZ2UoCgkJCScvc19uZXcnLAoJCQlbCgkJCQlpbnN0cnVtZW50LAoJCQkJc3ludGhJZCwKCQkJCWFkZEFjdGlvbiwKCQkJCXRhcmdldE5vZGUKCQkJXSArKyBzZWxmLmFzc29jaWF0aW9ucy5jb2xsZWN0Q2F0ZW5hdGUgeyA6ZWFjaCB8CgkJCQlbCgkJCQkJZWFjaC5rZXksCgkJCQkJZWFjaC52YWx1ZQoJCQkJXQoJCQl9CgkJKTsKCQlsZXQgc05ld0J1bmRsZSA9IE9zY0J1bmRsZShjdXJyZW50VGltZSArIGxhdGVuY3ksIFtzTmV3TWVzc2FnZV0pOwoJCXNlbGYuaW5jbHVkZXNLZXkoJ2dhdGUnKS5pZiB7CgkJCWxldCBzdXN0YWluID0gc2VsZlsnc3VzdGFpbiddOwoJCQlsZXQgcmVsZWFzZVRpbWUgPSBjdXJyZW50VGltZSArIHN1c3RhaW47CgkJCWxldCBuU2V0TWVzc2FnZSA9IE9zY01lc3NhZ2UoJy9uX3NldCcsIFtzeW50aElkLCAnZ2F0ZScsIDBdKTsKCQkJbGV0IG5TZXRCdW5kbGUgPSBPc2NCdW5kbGUocmVsZWFzZVRpbWUgKyBsYXRlbmN5LCBbblNldE1lc3NhZ2VdKTsKCQkJW3NOZXdCdW5kbGUsIG5TZXRCdW5kbGVdCgkJfSB7CgkJCVtzTmV3QnVuZGxlXQoJCX0KCX0=",
  sl.annotateFunction(function (_self, _currentTime) {
    /* Statements */
    let _latency = 0.2;
    let _instrument = _at_2(_self, "instrument");
    let _synthId = _plusSign_2(100n, _uniqueIdentifier_1(_system));
    let _addAction = 0n;
    let _targetNode = 1n;
    let _sNewMessage = _OscMessage_2(
      "/s_new",
      _plusSignPlusSign_2(
        [_instrument, _synthId, _addAction, _targetNode],
        _collectCatenate_2(
          _associations_1(_self),
          sl.annotateFunction(function (_each) {
            /* Statements */
            return [_key_1(_each), _value_1(_each)];
          }, ["each"]),
        ),
      ),
    );
    let _sNewBundle = _OscBundle_2(_plusSign_2(_currentTime, _latency), [
      _sNewMessage,
    ]);
    return _if_3(
      _includesKey_2(_self, "gate"),
      sl.annotateFunction(function () {
        /* Statements */
        let _sustain = _at_2(_self, "sustain");
        let _releaseTime = _plusSign_2(_currentTime, _sustain);
        let _nSetMessage = _OscMessage_2("/n_set", [_synthId, "gate", 0n]);
        let _nSetBundle = _OscBundle_2(_plusSign_2(_releaseTime, _latency), [
          _nSetMessage,
        ]);
        return [_sNewBundle, _nSetBundle];
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return [_sNewBundle];
      }, []),
    );
  }, ["self", "currentTime"]),
], [
  ["lsBind"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGlzQXRFbmQgPSBmYWxzZTsKCQlzZWxmLmNvbGxlY3QhKGxzQ29uc3RhbnQvMSk7CgkJRnVuY3Rpb25TdHJlYW0gewoJCQlpc0F0RW5kLmlmIHsKCQkJCW5pbAoJCQl9IHsKCQkJCWxldCBuZXh0TGlzdCA9IHNlbGYuY29sbGVjdChuZXh0LzEpOwoJCQkJbmV4dExpc3QuYW55U2F0aXNmeShpc05pbC8xKS5pZiB7CgkJCQkJaXNBdEVuZCA6PSB0cnVlOwoJCQkJCW5pbAoJCQkJfSB7CgkJCQkJbmV4dExpc3QKCQkJCX0KCQkJfQoJCX0gewoJCQlzZWxmLmRvKHJlc2V0IS8xKTsKCQkJaXNBdEVuZCA6PSBmYWxzZQoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _isAtEnd = false;
    _collectInPlace_2(_self, _lsConstant_1);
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
            let _nextList = _collect_2(_self, _next_1);
            return _if_3(
              _anySatisfy_2(_nextList, _isNil_1),
              sl.annotateFunction(function () {
                /* Statements */
                _isAtEnd = true;
                return null;
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                return _nextList;
              }, []),
            );
          }, []),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        _do_2(_self, _resetInPlace_1);
        return _isAtEnd = false;
      }, []),
    );
  }, ["self"]),
]]);
_declareMethodList_3(["@Number", "@Stream"], "Ls", [[
  ["lsBeta"],
  ["low", "high", "p1", "p2", "length", "randomNumberGenerator"],
  "eyA6bG93IDpoaWdoIDpwMSA6cDIgOmxlbmd0aCA6cmFuZG9tTnVtYmVyR2VuZXJhdG9yIHwKCQlsb3cgOj0gbHNDb25zdGFudChsb3cpOwoJCWhpZ2ggOj0gbHNDb25zdGFudChoaWdoKTsKCQlwMSA6PSBsc0NvbnN0YW50KHAxKTsKCQlwMiA6PSBsc0NvbnN0YW50KHAyKTsKCQlGdW5jdGlvblN0cmVhbSB7CgkJCWxldCBsaHMgPSBsb3cubmV4dDsKCQkJbGV0IHJocyA9IGhpZ2gubmV4dDsKCQkJcmFuZG9tTnVtYmVyR2VuZXJhdG9yLmJldGFEaXN0cmlidXRpb24ocDEubmV4dCwgcDIubmV4dCkgKiAocmhzIC0gbGhzKSArIGxocwoJCX0gewoJCQlsb3cucmVzZXQhOwoJCQloaWdoLnJlc2V0ITsKCQkJcDEucmVzZXQhOwoJCQlwMi5yZXNldCEKCQl9LnRha2UobGVuZ3RoKQoJfQ==",
  sl.annotateFunction(
    function (_low, _high, _p1, _p2, _length, _randomNumberGenerator) {
      /* Statements */
      _low = _lsConstant_1(_low);
      _high = _lsConstant_1(_high);
      _p1 = _lsConstant_1(_p1);
      _p2 = _lsConstant_1(_p2);
      return _take_2(
        _FunctionStream_2(
          sl.annotateFunction(function () {
            /* Statements */
            let _lhs = _next_1(_low);
            let _rhs = _next_1(_high);
            return _plusSign_2(
              _asterisk_2(
                _betaDistribution_3(
                  _randomNumberGenerator,
                  _next_1(_p1),
                  _next_1(_p2),
                ),
                _hyphenMinus_2(_rhs, _lhs),
              ),
              _lhs,
            );
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            _resetInPlace_1(_low);
            _resetInPlace_1(_high);
            _resetInPlace_1(_p1);
            return _resetInPlace_1(_p2);
          }, []),
        ),
        _length,
      );
    },
    ["low", "high", "p1", "p2", "length", "randomNumberGenerator"],
  ),
], [
  ["lsBrown"],
  ["low", "high", "step", "length", "randomNumberGenerator"],
  "eyA6bG93IDpoaWdoIDpzdGVwIDpsZW5ndGggOnJhbmRvbU51bWJlckdlbmVyYXRvciB8CgkJbHNCcm93blVzaW5nKAoJCQlsb3csCgkJCWhpZ2gsCgkJCXN0ZXAsCgkJCXJhbmRvbU51bWJlckdlbmVyYXRvciwKCQkJcmFuZG9tUmVhbC8zCgkJKS50YWtlKGxlbmd0aCkKCX0=",
  sl.annotateFunction(
    function (_low, _high, _step, _length, _randomNumberGenerator) {
      /* Statements */
      return _take_2(
        _lsBrownUsing_5(
          _low,
          _high,
          _step,
          _randomNumberGenerator,
          _randomReal_3,
        ),
        _length,
      );
    },
    ["low", "high", "step", "length", "randomNumberGenerator"],
  ),
], [
  ["lsBrownUsing"],
  ["low", "high", "step", "randomNumberGenerator", "aFunction/3"],
  "eyA6bG93IDpoaWdoIDpzdGVwIDpyYW5kb21OdW1iZXJHZW5lcmF0b3IgOmFGdW5jdGlvbi8zIHwKCQlsb3cgOj0gbHNDb25zdGFudChsb3cpOwoJCWhpZ2ggOj0gbHNDb25zdGFudChoaWdoKTsKCQlzdGVwIDo9IGxzQ29uc3RhbnQoc3RlcCk7CgkJbGV0IG5leHRJdGVtID0gYUZ1bmN0aW9uKHJhbmRvbU51bWJlckdlbmVyYXRvciwgW2xvdy5uZXh0LCBoaWdoLm5leHRdLCBbXSk7CgkJbG93LndpdGhXaXRoQ29sbGVjdChoaWdoLCBzdGVwKSB7IDpsb3cgOmhpZ2ggOnN0ZXAgfAoJCQlsZXQgYW5zd2VyID0gbmV4dEl0ZW07CgkJCW5leHRJdGVtIDo9IChuZXh0SXRlbSArIGFGdW5jdGlvbihyYW5kb21OdW1iZXJHZW5lcmF0b3IsIFtzdGVwLm5lZ2F0ZSwgc3RlcF0sIFtdKSkuZm9sZChsb3csIGhpZ2gpOwoJCQlhbnN3ZXIKCQl9Cgl9",
  sl.annotateFunction(
    function (_low, _high, _step, _randomNumberGenerator, _aFunction_3) {
      sl.splArityCheck(
        _aFunction_3,
        3,
        "Function definition: _low, _high, _step, _randomNumberGenerator, _aFunction_3",
      ); /* Statements */
      _low = _lsConstant_1(_low);
      _high = _lsConstant_1(_high);
      _step = _lsConstant_1(_step);
      let _nextItem = _aFunction_3(_randomNumberGenerator, [
        _next_1(_low),
        _next_1(_high),
      ], []);
      return _withWithCollect_4(
        _low,
        _high,
        _step,
        sl.annotateFunction(function (_low, _high, _step) {
          /* Statements */
          let _answer = _nextItem;
          _nextItem = _fold_3(
            _plusSign_2(
              _nextItem,
              _aFunction_3(
                _randomNumberGenerator,
                [_negate_1(_step), _step],
                [],
              ),
            ),
            _low,
            _high,
          );
          return _answer;
        }, ["low", "high", "step"]),
      );
    },
    ["low", "high", "step", "randomNumberGenerator", "aFunction/3"],
  ),
], [
  ["lsCauchy"],
  ["mean", "spread", "length", "randomNumberGenerator"],
  "eyA6bWVhbiA6c3ByZWFkIDpsZW5ndGggOnJhbmRvbU51bWJlckdlbmVyYXRvciB8CgkJbWVhbiA6PSBsc0NvbnN0YW50KG1lYW4pOwoJCXNwcmVhZCA6PSBsc0NvbnN0YW50KHNwcmVhZCk7CgkJbWVhbi53aXRoQ29sbGVjdCgKCQkJc3ByZWFkLAoJCQl7IDpwIDpxIHwKCQkJCXJhbmRvbU51bWJlckdlbmVyYXRvci5jYXVjaHlEaXN0cmlidXRpb24ocCwgcSkKCQkJfQoJCSkudGFrZShsZW5ndGgpCgl9",
  sl.annotateFunction(
    function (_mean, _spread, _length, _randomNumberGenerator) {
      /* Statements */
      _mean = _lsConstant_1(_mean);
      _spread = _lsConstant_1(_spread);
      return _take_2(
        _withCollect_3(
          _mean,
          _spread,
          sl.annotateFunction(function (_p, _q) {
            /* Statements */
            return _cauchyDistribution_3(_randomNumberGenerator, _p, _q);
          }, ["p", "q"]),
        ),
        _length,
      );
    },
    ["mean", "spread", "length", "randomNumberGenerator"],
  ),
], [
  ["lsIBrown"],
  ["low", "high", "step", "length", "randomNumberGenerator"],
  "eyA6bG93IDpoaWdoIDpzdGVwIDpsZW5ndGggOnJhbmRvbU51bWJlckdlbmVyYXRvciB8CgkJbHNCcm93blVzaW5nKAoJCQlsb3csCgkJCWhpZ2gsCgkJCXN0ZXAsCgkJCXJhbmRvbU51bWJlckdlbmVyYXRvciwKCQkJcmFuZG9tU21hbGxJbnRlZ2VyRXhjbHVkaW5nWmVyby8zCgkJKS50YWtlKGxlbmd0aCkKCX0=",
  sl.annotateFunction(
    function (_low, _high, _step, _length, _randomNumberGenerator) {
      /* Statements */
      return _take_2(
        _lsBrownUsing_5(
          _low,
          _high,
          _step,
          _randomNumberGenerator,
          _randomSmallIntegerExcludingZero_3,
        ),
        _length,
      );
    },
    ["low", "high", "step", "length", "randomNumberGenerator"],
  ),
], [
  ["lsWhite"],
  ["low", "high", "length", "randomNumberGenerator"],
  "eyA6bG93IDpoaWdoIDpsZW5ndGggOnJhbmRvbU51bWJlckdlbmVyYXRvciB8CgkJbHNDb25zdGFudChsb3cpLndpdGhDb2xsZWN0KAoJCQlsc0NvbnN0YW50KGhpZ2gpCgkJKSB7IDptaW4gOm1heCB8CgkJCXJhbmRvbU51bWJlckdlbmVyYXRvci5yYW5kb21SZWFsKFttaW4sIG1heF0sIFtdKQoJCX0udGFrZShsZW5ndGgpCgl9",
  sl.annotateFunction(function (_low, _high, _length, _randomNumberGenerator) {
    /* Statements */
    return _take_2(
      _withCollect_3(
        _lsConstant_1(_low),
        _lsConstant_1(_high),
        sl.annotateFunction(function (_min, _max) {
          /* Statements */
          return _randomReal_3(_randomNumberGenerator, [_min, _max], []);
        }, ["min", "max"]),
      ),
      _length,
    );
  }, ["low", "high", "length", "randomNumberGenerator"]),
]]);
_declareMethodList_3(["String"], "Ls", [[
  ["lsSet"],
  ["key", "value", "input"],
  "eyA6a2V5IDp2YWx1ZSA6aW5wdXQgfAoJCXZhbHVlIDo9IGxzQ29uc3RhbnQodmFsdWUpOwoJCWlucHV0LndpdGhDb2xsZWN0KHZhbHVlKSB7IDplYWNoIDp6IHwKCQkJZWFjaFtrZXldIDo9IHo7CgkJCWVhY2gKCQl9Cgl9",
  sl.annotateFunction(function (_key, _value, _input) {
    /* Statements */
    _value = _lsConstant_1(_value);
    return _withCollect_3(
      _input,
      _value,
      sl.annotateFunction(function (_each, _z) {
        /* Statements */
        _putInPlace_3(_each, _key, _z);
        return _each;
      }, ["each", "z"]),
    );
  }, ["key", "value", "input"]),
]]);
