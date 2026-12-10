_declareType_6(
  "RunArray",
  false,
  "RunArray",
  ["@Object", "@Equal", "@Store", "@At", "@Indices"],
  ["runLengths", "values", "cachedIndex", "cachedRun", "cachedOffset"],
  "List",
);
_declareMethodList_3(["RunArray"], "RunArray", [[
  ["IdentitySet", "runArrayToIdentitySet"],
  ["self"],
  "eyA6c2VsZiB8CgkJSWRlbnRpdHlTZXQoc2VsZi52YWx1ZXMpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _IdentitySet_1(_values_1(_self));
  }, ["self"]),
], [
  ["List", "runArrayToList"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGFuc3dlciA9IExpc3Qoc2VsZi5zaXplLCBuaWwpOwoJCXNlbGYud2l0aEluZGV4RG8geyA6ZWFjaCA6aW5kZXggfAoJCQlhbnN3ZXJbaW5kZXhdIDo9IGVhY2gKCQl9OwoJCWFuc3dlcgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _answer = _List_2(_size_1(_self), null);
    _withIndexDo_2(
      _self,
      sl.annotateFunction(function (_each, _index) {
        /* Statements */
        return _putInPlace_3(_answer, _index, _each);
      }, ["each", "index"]),
    );
    return _answer;
  }, ["self"]),
], [
  ["Multiset", "runArrayToMultiset"],
  ["self", "comparator/2"],
  "eyA6c2VsZiA6Y29tcGFyYXRvci8yIHwKCQlsZXQgYW5zd2VyID0gTXVsdGlzZXQoW10sIGNvbXBhcmF0b3IvMik7CgkJc2VsZi5ydW5MZW5ndGhzQW5kVmFsdWVzRG8geyA6cnVuIDp2YWx1ZSB8CgkJCWFuc3dlci5hZGRXaXRoT2NjdXJyZW5jZXMhKHZhbHVlLCBydW4pCgkJfTsKCQlhbnN3ZXIKCX0=",
  sl.annotateFunction(function (_self, _comparator_2) {
    sl.splArityCheck(
      _comparator_2,
      2,
      "Function definition: _self, _comparator_2",
    ); /* Statements */
    let _answer = _Multiset_2([], _comparator_2);
    _runLengthsAndValuesDo_2(
      _self,
      sl.annotateFunction(function (_run, _value) {
        /* Statements */
        return _addWithOccurrencesInPlace_3(_answer, _value, _run);
      }, ["run", "value"]),
    );
    return _answer;
  }, ["self", "comparator/2"]),
], [
  ["allocatedSize"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5ydW5MZW5ndGhzLnNpemUgKiAyICsgMwoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _plusSign_2(_asterisk_2(_size_1(_runLengths_1(_self)), 2n), 3n);
  }, ["self"]),
], [
  ["associations"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5ydW5MZW5ndGhzQW5kVmFsdWVzQ29sbGVjdCB7IDprZXkgOnZhbHVlIHwKCQkJa2V5IC0+IHZhbHVlCgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _runLengthsAndValuesCollect_2(
      _self,
      sl.annotateFunction(function (_key, _value) {
        /* Statements */
        return _hyphenMinusGreaterThanSign_2(_key, _value);
      }, ["key", "value"]),
    );
  }, ["self"]),
], [
  ["at"],
  ["self", "index"],
  "eyA6c2VsZiA6aW5kZXggfAoJCXNlbGYuYXRTZXRSdW5PZmZzZXRBbmRWYWx1ZShpbmRleCkgeyA6cnVuIDpvZmZzZXQgOnZhbHVlIHwKCQkJKG9mZnNldCA8IDApLmlmVHJ1ZSB7CgkJCQlzZWxmLmVycm9ySW52YWxpZEluZGV4KCdhdCcsIGluZGV4KQoJCQl9OwoJCQkob2Zmc2V0ID49IHNlbGYucnVuTGVuZ3Roc1tydW5dKS5pZlRydWUgewoJCQkJc2VsZi5pbmRleEVycm9yKGluZGV4KQoJCQl9OwoJCQl2YWx1ZQoJCX0KCX0=",
  sl.annotateFunction(function (_self, _index) {
    /* Statements */
    return _atSetRunOffsetAndValue_3(
      _self,
      _index,
      sl.annotateFunction(function (_run, _offset, _value) {
        /* Statements */
        _ifTrue_2(
          _lessThanSign_2(_offset, 0n),
          sl.annotateFunction(function () {
            /* Statements */
            return _errorInvalidIndex_3(_self, "at", _index);
          }, []),
        );
        _ifTrue_2(
          _greaterThanSignEqualsSign_2(
            _offset,
            _at_2(_runLengths_1(_self), _run),
          ),
          sl.annotateFunction(function () {
            /* Statements */
            return _indexError_2(_self, _index);
          }, []),
        );
        return _value;
      }, ["run", "offset", "value"]),
    );
  }, ["self", "index"]),
], [
  ["atSetRunOffsetAndValue"],
  ["self", "index", "aFunction/3"],
  "eyA6c2VsZiA6aW5kZXggOmFGdW5jdGlvbi8zIHwKCQlsZXQgbGltaXQgPSBzZWxmLnJ1bkxlbmd0aHMuc2l6ZTsKCQlsZXQgcnVuID0gbmlsOwoJCWxldCBvZmZzZXQgPSBuaWw7CgkJKAoJCQlzZWxmLmNhY2hlZEluZGV4ID09IG5pbCB8IHsKCQkJCWluZGV4IDwgc2VsZi5jYWNoZWRJbmRleAoJCQl9CgkJKS5pZiB7CgkJCXJ1biA6PSAxOwoJCQlvZmZzZXQgOj0gaW5kZXggLSAxCgkJfSB7CgkJCXJ1biA6PSBzZWxmLmNhY2hlZFJ1bjsKCQkJb2Zmc2V0IDo9IHNlbGYuY2FjaGVkT2Zmc2V0ICsgKGluZGV4IC0gc2VsZi5jYWNoZWRJbmRleCkKCQl9OwoJCXsKCQkJcnVuIDw9IGxpbWl0ICYgewoJCQkJb2Zmc2V0ID49IHNlbGYucnVuTGVuZ3Roc1tydW5dCgkJCX0KCQl9LndoaWxlVHJ1ZSB7CgkJCW9mZnNldCA6PSBvZmZzZXQgLSBzZWxmLnJ1bkxlbmd0aHNbcnVuXTsKCQkJcnVuIDo9IHJ1biArIDEKCQl9OwoJCXNlbGYuY2FjaGVkSW5kZXggOj0gaW5kZXg7CgkJc2VsZi5jYWNoZWRSdW4gOj0gcnVuOwoJCXNlbGYuY2FjaGVkT2Zmc2V0IDo9IG9mZnNldDsKCQkocnVuID4gbGltaXQpLmlmVHJ1ZSB7CgkJCXJ1biA6PSBydW4gLSAxOwoJCQlvZmZzZXQgOj0gb2Zmc2V0ICsgc2VsZi5ydW5MZW5ndGhzW3J1bl0KCQl9OwoJCWFGdW5jdGlvbihydW4sIG9mZnNldCwgc2VsZi52YWx1ZXNbcnVuXSkKCX0=",
  sl.annotateFunction(function (_self, _index, _aFunction_3) {
    sl.splArityCheck(
      _aFunction_3,
      3,
      "Function definition: _self, _index, _aFunction_3",
    ); /* Statements */
    let _limit = _size_1(_runLengths_1(_self));
    let _run = null;
    let _offset = null;
    _if_3(
      _verticalLine_2(
        _equalsSignEqualsSign_2(_cachedIndex_1(_self), null),
        sl.annotateFunction(function () {
          /* Statements */
          return _lessThanSign_2(_index, _cachedIndex_1(_self));
        }, []),
      ),
      sl.annotateFunction(function () {
        /* Statements */
        _run = 1n;
        return _offset = _hyphenMinus_2(_index, 1n);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        _run = _cachedRun_1(_self);
        return _offset = _plusSign_2(
          _cachedOffset_1(_self),
          _hyphenMinus_2(_index, _cachedIndex_1(_self)),
        );
      }, []),
    );
    _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _ampersand_2(
          _lessThanSignEqualsSign_2(_run, _limit),
          sl.annotateFunction(function () {
            /* Statements */
            return _greaterThanSignEqualsSign_2(
              _offset,
              _at_2(_runLengths_1(_self), _run),
            );
          }, []),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        _offset = _hyphenMinus_2(_offset, _at_2(_runLengths_1(_self), _run));
        return _run = _plusSign_2(_run, 1n);
      }, []),
    );
    _cachedIndexMutateInPlace_2(_self, _index);
    _cachedRunMutateInPlace_2(_self, _run);
    _cachedOffsetMutateInPlace_2(_self, _offset);
    _ifTrue_2(
      _greaterThanSign_2(_run, _limit),
      sl.annotateFunction(function () {
        /* Statements */
        _run = _hyphenMinus_2(_run, 1n);
        return _offset = _plusSign_2(
          _offset,
          _at_2(_runLengths_1(_self), _run),
        );
      }, []),
    );
    return _aFunction_3(_run, _offset, _at_2(_values_1(_self), _run));
  }, ["self", "index", "aFunction/3"]),
], [
  ["do"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCTEudG9EbyhzZWxmLnJ1bkxlbmd0aHMuc2l6ZSkgeyA6aW5kZXggfAoJCQlsZXQgcnVuID0gc2VsZi5ydW5MZW5ndGhzW2luZGV4XTsKCQkJbGV0IHZhbHVlID0gc2VsZi52YWx1ZXNbaW5kZXhdOwoJCQl7CgkJCQlydW4gOj0gcnVuIC0gMTsKCQkJCXJ1biA+PSAwCgkJCX0ud2hpbGVUcnVlIHsKCQkJCWFGdW5jdGlvbih2YWx1ZSkKCQkJfQoJCX0KCX0=",
  sl.annotateFunction(function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    ); /* Statements */
    return _toDo_3(
      1n,
      _size_1(_runLengths_1(_self)),
      sl.annotateFunction(function (_index) {
        /* Statements */
        let _run = _at_2(_runLengths_1(_self), _index);
        let _value = _at_2(_values_1(_self), _index);
        return _whileTrue_2(
          sl.annotateFunction(function () {
            /* Statements */
            _run = _hyphenMinus_2(_run, 1n);
            return _greaterThanSignEqualsSign_2(_run, 0n);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _aFunction_1(_value);
          }, []),
        );
      }, ["index"]),
    );
  }, ["self", "aFunction/1"]),
], [
  ["first"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi52YWx1ZXNbMV0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _at_2(_values_1(_self), 1n);
  }, ["self"]),
], [
  ["includes"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCXNlbGYudmFsdWVzLmluY2x1ZGVzKGFuT2JqZWN0KQoJfQ==",
  sl.annotateFunction(function (_self, _anObject) {
    /* Statements */
    return _includes_2(_values_1(_self), _anObject);
  }, ["self", "anObject"]),
], [
  ["indices"],
  ["self"],
  "eyA6c2VsZiB8CgkJMS50byhzZWxmLnNpemUpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _to_2(1n, _size_1(_self));
  }, ["self"]),
], [
  ["isEqualBy"],
  ["self", "anObject", "aFunction/2"],
  "eyA6c2VsZiA6YW5PYmplY3QgOmFGdW5jdGlvbi8yIHwKCQkoc2VsZiA9PSBhbk9iamVjdCkuaWYgewoJCQl0cnVlCgkJfSB7CgkJCWFuT2JqZWN0LmlzUnVuQXJyYXkgJiB7CgkJCQlzZWxmLnJ1bkxlbmd0aHMuaGFzRXF1YWxFbGVtZW50cyhhbk9iamVjdC5ydW5MZW5ndGhzLCBhRnVuY3Rpb24vMikgJiB7CgkJCQkJc2VsZi52YWx1ZXMuaGFzRXF1YWxFbGVtZW50cyhhbk9iamVjdC52YWx1ZXMsIGFGdW5jdGlvbi8yKQoJCQkJfQoJCQl9CgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _anObject, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _anObject, _aFunction_2",
    ); /* Statements */
    return _if_3(
      _equalsSignEqualsSign_2(_self, _anObject),
      sl.annotateFunction(function () {
        /* Statements */
        return true;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _ampersand_2(
          _isRunArray_1(_anObject),
          sl.annotateFunction(function () {
            /* Statements */
            return _ampersand_2(
              _hasEqualElements_3(
                _runLengths_1(_self),
                _runLengths_1(_anObject),
                _aFunction_2,
              ),
              sl.annotateFunction(function () {
                /* Statements */
                return _hasEqualElements_3(
                  _values_1(_self),
                  _values_1(_anObject),
                  _aFunction_2,
                );
              }, []),
            );
          }, []),
        );
      }, []),
    );
  }, ["self", "anObject", "aFunction/2"]),
], [
  ["isSorted"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi52YWx1ZXMuaXNTb3J0ZWQKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _isSorted_1(_values_1(_self));
  }, ["self"]),
], [
  ["isSorted", "isSortedBy"],
  ["self", "aFunction/2"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzIgfAoJCXNlbGYudmFsdWVzLmlzU29ydGVkQnkoYUZ1bmN0aW9uLzIpCgl9",
  sl.annotateFunction(function (_self, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _aFunction_2",
    ); /* Statements */
    return _isSortedBy_2(_values_1(_self), _aFunction_2);
  }, ["self", "aFunction/2"]),
], [
  ["last"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi52YWx1ZXNbc2VsZi52YWx1ZXMuc2l6ZV0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _at_2(_values_1(_self), _size_1(_values_1(_self)));
  }, ["self"]),
], [
  ["postCopy"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5ydW5MZW5ndGhzIDo9IHNlbGYucnVuTGVuZ3Rocy5jb3B5OwoJCXNlbGYudmFsdWVzIDo9IHNlbGYudmFsdWVzLmNvcHkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    _runLengthsMutateInPlace_2(_self, _copy_1(_runLengths_1(_self)));
    return _valuesMutateInPlace_2(_self, _copy_1(_values_1(_self)));
  }, ["self"]),
], [
  ["reverse"],
  ["self"],
  "eyA6c2VsZiB8CgkJUnVuQXJyYXkoc2VsZi5ydW5MZW5ndGhzLnJldmVyc2UsIHNlbGYudmFsdWVzLnJldmVyc2UpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _RunArray_2(
      _reverse_1(_runLengths_1(_self)),
      _reverse_1(_values_1(_self)),
    );
  }, ["self"]),
], [
  ["runLengthAt"],
  ["self", "index"],
  "eyA6c2VsZiA6aW5kZXggfAoJCXNlbGYuYXRTZXRSdW5PZmZzZXRBbmRWYWx1ZShpbmRleCkgeyA6cnVuIDpvZmZzZXQgOnZhbHVlIHwKCQkJc2VsZi5ydW5MZW5ndGhzW3J1bl0gLSBvZmZzZXQKCQl9Cgl9",
  sl.annotateFunction(function (_self, _index) {
    /* Statements */
    return _atSetRunOffsetAndValue_3(
      _self,
      _index,
      sl.annotateFunction(function (_run, _offset, _value) {
        /* Statements */
        return _hyphenMinus_2(_at_2(_runLengths_1(_self), _run), _offset);
      }, ["run", "offset", "value"]),
    );
  }, ["self", "index"]),
], [
  ["runLengthsAndValues"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5ydW5MZW5ndGhzQW5kVmFsdWVzQ29sbGVjdCB7IDprZXkgOnZhbHVlIHwKCQkJW2tleSwgdmFsdWVdCgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _runLengthsAndValuesCollect_2(
      _self,
      sl.annotateFunction(function (_key, _value) {
        /* Statements */
        return [_key, _value];
      }, ["key", "value"]),
    );
  }, ["self"]),
], [
  ["runLengthsAndValuesCollect"],
  ["self", "aFunction/2"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzIgfAoJCXNlbGYucnVuTGVuZ3Rocy53aXRoQ29sbGVjdChzZWxmLnZhbHVlcywgYUZ1bmN0aW9uLzIpCgl9",
  sl.annotateFunction(function (_self, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _aFunction_2",
    ); /* Statements */
    return _withCollect_3(_runLengths_1(_self), _values_1(_self), _aFunction_2);
  }, ["self", "aFunction/2"]),
], [
  ["runLengthsAndValuesDo"],
  ["self", "aFunction/2"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzIgfAoJCXNlbGYucnVuTGVuZ3Rocy53aXRoRG8oc2VsZi52YWx1ZXMsIGFGdW5jdGlvbi8yKQoJfQ==",
  sl.annotateFunction(function (_self, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _aFunction_2",
    ); /* Statements */
    return _withDo_3(_runLengths_1(_self), _values_1(_self), _aFunction_2);
  }, ["self", "aFunction/2"]),
], [
  ["runLengthsOf"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCWxldCBhbnN3ZXIgPSBbXTsKCQlzZWxmLnJ1bkxlbmd0aHNBbmRWYWx1ZXNEbyB7IDpydW4gOnZhbHVlIHwKCQkJKHZhbHVlID0gYW5PYmplY3QpLmlmVHJ1ZSB7CgkJCQlhbnN3ZXIuYWRkIShydW4pCgkJCX0KCQl9OwoJCWFuc3dlcgoJfQ==",
  sl.annotateFunction(function (_self, _anObject) {
    /* Statements */
    let _answer = [];
    _runLengthsAndValuesDo_2(
      _self,
      sl.annotateFunction(function (_run, _value) {
        /* Statements */
        return _ifTrue_2(
          _equalsSign_2(_value, _anObject),
          sl.annotateFunction(function () {
            /* Statements */
            return _addInPlace_2(_answer, _run);
          }, []),
        );
      }, ["run", "value"]),
    );
    return _answer;
  }, ["self", "anObject"]),
], [
  ["size"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5ydW5MZW5ndGhzLnN1bQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _sum_1(_runLengths_1(_self));
  }, ["self"]),
], [
  ["storeString"],
  ["self"],
  "eyA6c2VsZiB8CgkJJ1J1bkFycmF5KCUsICUpJy5mb3JtYXQoCgkJCVsKCQkJCXNlbGYucnVuTGVuZ3Rocy5zdG9yZVN0cmluZywKCQkJCXNlbGYudmFsdWVzLnN0b3JlU3RyaW5nCgkJCV0KCQkpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _format_2("RunArray(%, %)", [
      _storeString_1(_runLengths_1(_self)),
      _storeString_1(_values_1(_self)),
    ]);
  }, ["self"]),
], [
  ["withIndexDo"],
  ["self", "aFunction/2"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzIgfAoJCWxldCBpbmRleCA9IDBMOwoJCTFMLnRvRG8oc2VsZi5ydW5MZW5ndGhzLnNpemUpIHsgOnJ1bkluZGV4IHwKCQkJbGV0IHJ1biA9IHNlbGYucnVuTGVuZ3Roc1tydW5JbmRleF07CgkJCWxldCB2YWx1ZSA9IHNlbGYudmFsdWVzW3J1bkluZGV4XTsKCQkJewoJCQkJKHJ1biA6PSBydW4gLSAxTCkgPj0gMEwKCQkJfS53aGlsZVRydWUgewoJCQkJaW5kZXggOj0gaW5kZXggKyAxTDsKCQkJCWFGdW5jdGlvbih2YWx1ZSwgaW5kZXgpCgkJCX0KCQl9Cgl9",
  sl.annotateFunction(function (_self, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _aFunction_2",
    ); /* Statements */
    let _index = 0n;
    return _toDo_3(
      1n,
      _size_1(_runLengths_1(_self)),
      sl.annotateFunction(function (_runIndex) {
        /* Statements */
        let _run = _at_2(_runLengths_1(_self), _runIndex);
        let _value = _at_2(_values_1(_self), _runIndex);
        return _whileTrue_2(
          sl.annotateFunction(function () {
            /* Statements */
            return _greaterThanSignEqualsSign_2(
              _run = _hyphenMinus_2(_run, 1n),
              0n,
            );
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            _index = _plusSign_2(_index, 1n);
            return _aFunction_2(_value, _index);
          }, []),
        );
      }, ["runIndex"]),
    );
  }, ["self", "aFunction/2"]),
], [
  ["withStartStopAndValueDo"],
  ["self", "aFunction/3"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzMgfAoJCWxldCBzdGFydCA9IDFMOwoJCXNlbGYucnVuTGVuZ3Rocy53aXRoRG8oc2VsZi52YWx1ZXMpIHsgOmxlbmd0aCA6dmFsdWUgfAoJCQlsZXQgc3RvcCA9IHN0YXJ0ICsgbGVuZ3RoIC0gMUw7CgkJCWFGdW5jdGlvbihzdGFydCwgc3RvcCwgdmFsdWUpOwoJCQlzdGFydCA6PSBzdG9wICsgMUwKCQl9Cgl9",
  sl.annotateFunction(function (_self, _aFunction_3) {
    sl.splArityCheck(
      _aFunction_3,
      3,
      "Function definition: _self, _aFunction_3",
    ); /* Statements */
    let _start = 1n;
    return _withDo_3(
      _runLengths_1(_self),
      _values_1(_self),
      sl.annotateFunction(function (_length, _value) {
        /* Statements */
        let _stop = _hyphenMinus_2(_plusSign_2(_start, _length), 1n);
        _aFunction_3(_start, _stop, _value);
        return _start = _plusSign_2(_stop, 1n);
      }, ["length", "value"]),
    );
  }, ["self", "aFunction/3"]),
]]);
_declareMethodList_3(["List"], "RunArray", [[
  ["RunArray"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5ydW5BcnJheVdpdGgoaWRlbnRpdHkvMSkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _runArrayWith_2(_self, _identity_1);
  }, ["self"]),
], [
  ["RunArray"],
  ["self", "values"],
  "eyA6c2VsZiA6dmFsdWVzIHwKCQl1bmNoZWNrZWRSdW5BcnJheShzZWxmLCB2YWx1ZXMsIG5pbCwgbmlsLCBuaWwpCgl9",
  sl.annotateFunction(function (_self, _values) {
    /* Statements */
    return _uncheckedRunArray_5(_self, _values, null, null, null);
  }, ["self", "values"]),
], [
  ["associationListToRunArray"],
  ["self"],
  "eyA6c2VsZiB8CgkJUnVuQXJyYXkoCgkJCXNlbGYuY29sbGVjdChrZXkvMSksCgkJCXNlbGYuY29sbGVjdCh2YWx1ZS8xKQoJCSkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _RunArray_2(_collect_2(_self, _key_1), _collect_2(_self, _value_1));
  }, ["self"]),
], [
  ["runArrayWith"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCWxldCBydW5MZW5ndGhzID0gW107CgkJbGV0IHZhbHVlcyA9IFtdOwoJCWxldCBsYXN0TGVuZ3RoID0gMEw7CgkJbGV0IGxhc3RWYWx1ZSA9IG5pbDsKCQlsZXQgbGFzdEluZGV4ID0gbmlsOwoJCXNlbGYuZG8geyA6ZWFjaCB8CgkJCWxldCB2YWx1ZSA9IGFGdW5jdGlvbihlYWNoKTsKCQkJKGxhc3RWYWx1ZSA9IHZhbHVlKS5pZiB7CgkJCQlsYXN0TGVuZ3RoIDo9IGxhc3RMZW5ndGggKyAxTAoJCQl9IHsKCQkJCShsYXN0TGVuZ3RoID4gMEwpLmlmVHJ1ZSB7CgkJCQkJcnVuTGVuZ3Rocy5hZGQhKGxhc3RMZW5ndGgpOwoJCQkJCXZhbHVlcy5hZGQhKGxhc3RWYWx1ZSkKCQkJCX07CgkJCQlsYXN0TGVuZ3RoIDo9IDFMOwoJCQkJbGFzdFZhbHVlIDo9IHZhbHVlCgkJCX0KCQl9OwoJCShsYXN0TGVuZ3RoID4gMEwpLmlmVHJ1ZSB7CgkJCXJ1bkxlbmd0aHMuYWRkIShsYXN0TGVuZ3RoKTsKCQkJdmFsdWVzLmFkZCEobGFzdFZhbHVlKQoJCX07CgkJUnVuQXJyYXkocnVuTGVuZ3RocywgdmFsdWVzKQoJfQ==",
  sl.annotateFunction(function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    ); /* Statements */
    let _runLengths = [];
    let _values = [];
    let _lastLength = 0n;
    let _lastValue = null;
    let _lastIndex = null;
    _do_2(
      _self,
      sl.annotateFunction(function (_each) {
        /* Statements */
        let _value = _aFunction_1(_each);
        return _if_3(
          _equalsSign_2(_lastValue, _value),
          sl.annotateFunction(function () {
            /* Statements */
            return _lastLength = _plusSign_2(_lastLength, 1n);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            _ifTrue_2(
              _greaterThanSign_2(_lastLength, 0n),
              sl.annotateFunction(function () {
                /* Statements */
                _addInPlace_2(_runLengths, _lastLength);
                return _addInPlace_2(_values, _lastValue);
              }, []),
            );
            _lastLength = 1n;
            return _lastValue = _value;
          }, []),
        );
      }, ["each"]),
    );
    _ifTrue_2(
      _greaterThanSign_2(_lastLength, 0n),
      sl.annotateFunction(function () {
        /* Statements */
        _addInPlace_2(_runLengths, _lastLength);
        return _addInPlace_2(_values, _lastValue);
      }, []),
    );
    return _RunArray_2(_runLengths, _values);
  }, ["self", "aFunction/1"]),
]]);
_declareMethodList_3(["List"], "RunArray", [[
  ["runLengths"],
  ["self"],
  "eyA6c2VsZiB8CgkJUnVuQXJyYXkoc2VsZikucnVuTGVuZ3RocwoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _runLengths_1(_RunArray_1(_self));
  }, ["self"]),
], [
  ["runLengthsOf"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCVJ1bkFycmF5KHNlbGYpLnJ1bkxlbmd0aHNPZihhbk9iamVjdCkKCX0=",
  sl.annotateFunction(function (_self, _anObject) {
    /* Statements */
    return _runLengthsOf_2(_RunArray_1(_self), _anObject);
  }, ["self", "anObject"]),
]]);
_declareMethodList_3(["String"], "RunArray", [[
  ["RunArray"],
  ["self"],
  "eyA6c2VsZiB8CgkJUnVuQXJyYXkoTGlzdChzZWxmKSkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _RunArray_1(_List_1(_self));
  }, ["self"]),
]]);
