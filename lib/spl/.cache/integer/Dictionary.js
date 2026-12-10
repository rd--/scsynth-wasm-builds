/*  Requires: List  */

_declareTrait_2("@Dictionary", "Dictionary");
_declareMethodList_3(["@Dictionary"], "Dictionary", [[
  ["addInPlace"],
  ["self", "anAssociation"],
  "eyA6c2VsZiA6YW5Bc3NvY2lhdGlvbiB8CgkJc2VsZi5pbmNsdWRlc0tleShhbkFzc29jaWF0aW9uLmtleSkuaWYgewoJCQlzZWxmLmVycm9yKCdARGljdGlvbmFyeT4+YWRkOiBrZXkgZXhpc3RzJywgW2FuQXNzb2NpYXRpb24ua2V5XSkKCQl9IHsKCQkJc2VsZlthbkFzc29jaWF0aW9uLmtleV0gOj0gYW5Bc3NvY2lhdGlvbi52YWx1ZTsKCQkJYW5Bc3NvY2lhdGlvbgoJCX0KCX0=",
  sl.annotateFunction(function (_self, _anAssociation) {
    /* Statements */
    return _if_3(
      _includesKey_2(_self, _key_1(_anAssociation)),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_3(_self, "@Dictionary>>add: key exists", [
          _key_1(_anAssociation),
        ]);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        _putInPlace_3(_self, _key_1(_anAssociation), _value_1(_anAssociation));
        return _anAssociation;
      }, []),
    );
  }, ["self", "anAssociation"]),
], [
  ["addAllInPlace"],
  ["self", "aCollection"],
  "eyA6c2VsZiA6YUNvbGxlY3Rpb24gfAoJCWFDb2xsZWN0aW9uLmFzc29jaWF0aW9uc0RvIHsgOmFuQXNzb2NpYXRpb24gfAoJCQlzZWxmLmFkZCEoYW5Bc3NvY2lhdGlvbikKCQl9OwoJCWFDb2xsZWN0aW9uCgl9",
  sl.annotateFunction(function (_self, _aCollection) {
    /* Statements */
    _associationsDo_2(
      _aCollection,
      sl.annotateFunction(function (_anAssociation) {
        /* Statements */
        return _addInPlace_2(_self, _anAssociation);
      }, ["anAssociation"]),
    );
    return _aCollection;
  }, ["self", "aCollection"]),
], [
  ["assertIsValidKey"],
  ["self", "key"],
  "eyA6c2VsZiA6a2V5IHwKCQlzZWxmLmluY2x1ZGVzS2V5KGtleSkuaWYgewoJCQlrZXkKCQl9IHsKCQkJc2VsZi5lcnJvcignQERpY3Rpb25hcnk+PmFzc2VydElzVmFsaWRLZXk6IG5vIHN1Y2gga2V5JywgW2tleV0pCgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _key) {
    /* Statements */
    return _if_3(
      _includesKey_2(_self, _key),
      sl.annotateFunction(function () {
        /* Statements */
        return _key;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_3(_self, "@Dictionary>>assertIsValidKey: no such key", [
          _key,
        ]);
      }, []),
    );
  }, ["self", "key"]),
], [
  ["associationAt"],
  ["self", "key"],
  "eyA6c2VsZiA6a2V5IHwKCQlzZWxmLmFzc29jaWF0aW9uQXRJZkFic2VudChrZXkpIHsKCQkJc2VsZi5lcnJvcignQERpY3Rpb25hcnk+PmFzc29jaWF0aW9uQXQ6IG5vIHN1Y2gga2V5JykKCQl9Cgl9",
  sl.annotateFunction(function (_self, _key) {
    /* Statements */
    return _associationAtIfAbsent_3(
      _self,
      _key,
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "@Dictionary>>associationAt: no such key");
      }, []),
    );
  }, ["self", "key"]),
], [
  ["associationAtIfAbsent"],
  ["self", "key", "aFunction/0"],
  "eyA6c2VsZiA6a2V5IDphRnVuY3Rpb24vMCB8CgkJc2VsZi5hdElmUHJlc2VudElmQWJzZW50KGtleSkgeyA6dmFsdWUgfAoJCQlrZXkgLT4gdmFsdWUKCQl9IHsKCQkJYUZ1bmN0aW9uKCkKCQl9Cgl9",
  sl.annotateFunction(function (_self, _key, _aFunction_0) {
    sl.splArityCheck(
      _aFunction_0,
      0,
      "Function definition: _self, _key, _aFunction_0",
    ); /* Statements */
    return _atIfPresentIfAbsent_4(
      _self,
      _key,
      sl.annotateFunction(function (_value) {
        /* Statements */
        return _hyphenMinusGreaterThanSign_2(_key, _value);
      }, ["value"]),
      sl.annotateFunction(function () {
        /* Statements */
        return _aFunction_0();
      }, []),
    );
  }, ["self", "key", "aFunction/0"]),
], [
  ["associations", "List"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGFuc3dlciA9IFtdOwoJCXNlbGYuYXNzb2NpYXRpb25zRG8geyA6ZWFjaCB8CgkJCWFuc3dlci5hZGQhKGVhY2gpCgkJfTsKCQlhbnN3ZXIKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _answer = [];
    _associationsDo_2(
      _self,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _addInPlace_2(_answer, _each);
      }, ["each"]),
    );
    return _answer;
  }, ["self"]),
], [
  ["associationsAllSatisfy"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCXdpdGhSZXR1cm4geyA6cmV0dXJuLzEgfAoJCQlzZWxmLmFzc29jaWF0aW9uc0RvIHsgOmVhY2ggfAoJCQkJYUZ1bmN0aW9uKGVhY2gpLmlmRmFsc2UgewoJCQkJCWZhbHNlLnJldHVybgoJCQkJfQoJCQl9OwoJCQl0cnVlCgkJfQoJfQ==",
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
      _associationsDo_2(
        _self,
        sl.annotateFunction(function (_each) {
          /* Statements */
          return _ifFalse_2(
            _aFunction_1(_each),
            sl.annotateFunction(function () {
              /* Statements */
              return _return_1(false);
            }, []),
          );
        }, ["each"]),
      );
      return true;
    }, ["return/1"]));
  }, ["self", "aFunction/1"]),
], [
  ["associationsDo"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCXNlbGYua2V5c0FuZFZhbHVlc0RvIHsgOmtleSA6dmFsdWUgfAoJCQlhRnVuY3Rpb24oa2V5IC0+IHZhbHVlKQoJCX0KCX0=",
  sl.annotateFunction(function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    ); /* Statements */
    return _keysAndValuesDo_2(
      _self,
      sl.annotateFunction(function (_key, _value) {
        /* Statements */
        return _aFunction_1(_hyphenMinusGreaterThanSign_2(_key, _value));
      }, ["key", "value"]),
    );
  }, ["self", "aFunction/1"]),
], [
  ["associationsRemoveInPlace"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCWxldCByZW1vdmFscyA9IFtdOwoJCXNlbGYuYXNzb2NpYXRpb25zRG8geyA6ZWFjaCB8CgkJCWFGdW5jdGlvbihlYWNoKS5pZlRydWUgewoJCQkJcmVtb3ZhbHMuYWRkIShlYWNoLmtleSkKCQkJfQoJCX07CgkJcmVtb3ZhbHMuZG8geyA6a2V5IHwKCQkJc2VsZi5yZW1vdmVLZXkhKGtleSkKCQl9OwoJCXJlbW92YWxzCgl9",
  sl.annotateFunction(function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    ); /* Statements */
    let _removals = [];
    _associationsDo_2(
      _self,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _ifTrue_2(
          _aFunction_1(_each),
          sl.annotateFunction(function () {
            /* Statements */
            return _addInPlace_2(_removals, _key_1(_each));
          }, []),
        );
      }, ["each"]),
    );
    _do_2(
      _removals,
      sl.annotateFunction(function (_key) {
        /* Statements */
        return _removeKeyInPlace_2(_self, _key);
      }, ["key"]),
    );
    return _removals;
  }, ["self", "aFunction/1"]),
], [
  ["associationsSelect"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCWxldCBhbnN3ZXIgPSBzZWxmLm5ldzsKCQlzZWxmLmFzc29jaWF0aW9uc0RvIHsgOmVhY2ggfAoJCQllYWNoLmFGdW5jdGlvbi5pZlRydWUgewoJCQkJYW5zd2VyLmFkZCEoZWFjaCkKCQkJfQoJCX07CgkJYW5zd2VyCgl9",
  sl.annotateFunction(function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    ); /* Statements */
    let _answer = _new_1(_self);
    _associationsDo_2(
      _self,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _ifTrue_2(
          _aFunction_1(_each),
          sl.annotateFunction(function () {
            /* Statements */
            return _addInPlace_2(_answer, _each);
          }, []),
        );
      }, ["each"]),
    );
    return _answer;
  }, ["self", "aFunction/1"]),
], [
  ["associationsSwapped"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGFuc3dlciA9IFtdOwoJCXNlbGYuYXNzb2NpYXRpb25zRG8geyA6YW5Bc3NvY2lhdGlvbiB8CgkJCWFuc3dlci5hZGQhKGFuQXNzb2NpYXRpb24udmFsdWUgLT4gYW5Bc3NvY2lhdGlvbi5rZXkpCgkJfTsKCQlhbnN3ZXIKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _answer = [];
    _associationsDo_2(
      _self,
      sl.annotateFunction(function (_anAssociation) {
        /* Statements */
        return _addInPlace_2(
          _answer,
          _hyphenMinusGreaterThanSign_2(
            _value_1(_anAssociation),
            _key_1(_anAssociation),
          ),
        );
      }, ["anAssociation"]),
    );
    return _answer;
  }, ["self"]),
], [
  ["at"],
  ["self", "key"],
  "eyA6c2VsZiA6a2V5IHwKCQlzZWxmLmF0SWZBYnNlbnQoa2V5KSB7CgkJCXNlbGYuZXJyb3IoJ0BEaWN0aW9uYXJ5Pj5hdDogdW5rbm93biBrZXknLCBba2V5XSkKCQl9Cgl9",
  sl.annotateFunction(function (_self, _key) {
    /* Statements */
    return _atIfAbsent_3(
      _self,
      _key,
      sl.annotateFunction(function () {
        /* Statements */
        return _error_3(_self, "@Dictionary>>at: unknown key", [_key]);
      }, []),
    );
  }, ["self", "key"]),
], [
  ["atAll"],
  ["self", "keys"],
  "eyA6c2VsZiA6a2V5cyB8CgkJa2V5cy5jb2xsZWN0IHsgOmVhY2ggfAoJCQlzZWxmLmF0KGVhY2gpCgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _keys) {
    /* Statements */
    return _collect_2(
      _keys,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _at_2(_self, _each);
      }, ["each"]),
    );
  }, ["self", "keys"]),
], [
  ["atAllPath"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJbGV0IFtrZXlzXSA9IG9wZXJhbmQ7CgkJc2VsZi5hdEFsbChrZXlzKQoJfQ==",
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    let __SplVar1 = _assertIsOfSize_2(_operand, 1n);
    let _keys = _at_2(__SplVar1, 1n);
    return _atAll_2(_self, _keys);
  }, ["self", "operand"]),
], [
  ["atIfAbsent"],
  ["self", "key", "ifAbsent/0"],
  "eyA6c2VsZiA6a2V5IDppZkFic2VudC8wIHwKCQlzZWxmLnR5cGVSZXNwb25zaWJpbGl0eSgnQERpY3Rpb25hcnk+PmF0SWZBYnNlbnQnKQoJfQ==",
  sl.annotateFunction(function (_self, _key, _ifAbsent_0) {
    sl.splArityCheck(
      _ifAbsent_0,
      0,
      "Function definition: _self, _key, _ifAbsent_0",
    ); /* Statements */
    return _typeResponsibility_2(_self, "@Dictionary>>atIfAbsent");
  }, ["self", "key", "ifAbsent/0"]),
], [
  ["collect"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCWxldCBhbnN3ZXIgPSBzZWxmLm5ldzsKCQlzZWxmLmtleXNBbmRWYWx1ZXNEbyB7IDprZXkgOnZhbHVlIHwKCQkJYW5zd2VyLmFkZCEoa2V5IC0+IGFGdW5jdGlvbih2YWx1ZSkpCgkJfTsKCQlhbnN3ZXIKCX0=",
  sl.annotateFunction(function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    ); /* Statements */
    let _answer = _new_1(_self);
    _keysAndValuesDo_2(
      _self,
      sl.annotateFunction(function (_key, _value) {
        /* Statements */
        return _addInPlace_2(
          _answer,
          _hyphenMinusGreaterThanSign_2(_key, _aFunction_1(_value)),
        );
      }, ["key", "value"]),
    );
    return _answer;
  }, ["self", "aFunction/1"]),
], [
  ["collectInPlace"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCXNlbGYua2V5c0RvIHsgOmtleSB8CgkJCXNlbGZba2V5XSA6PSBhRnVuY3Rpb24oc2VsZltrZXldKQoJCX07CgkJc2VsZgoJfQ==",
  sl.annotateFunction(function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    ); /* Statements */
    _keysDo_2(
      _self,
      sl.annotateFunction(function (_key) {
        /* Statements */
        return _putInPlace_3(_self, _key, _aFunction_1(_at_2(_self, _key)));
      }, ["key"]),
    );
    return _self;
  }, ["self", "aFunction/1"]),
], [
  ["concatenation", "plusSignPlusSign"],
  ["self", "aDictionary"],
  "eyA6c2VsZiA6YURpY3Rpb25hcnkgfAoJCWxldCBhbnN3ZXIgPSBzZWxmLmNvcHk7CgkJYW5zd2VyLmluY2x1ZGVBbGwhKGFEaWN0aW9uYXJ5KTsKCQlhbnN3ZXIKCX0=",
  sl.annotateFunction(function (_self, _aDictionary) {
    /* Statements */
    let _answer = _copy_1(_self);
    _includeAllInPlace_2(_answer, _aDictionary);
    return _answer;
  }, ["self", "aDictionary"]),
], [
  ["declareFrom"],
  ["self", "key", "aDictionary"],
  "eyA6c2VsZiA6a2V5IDphRGljdGlvbmFyeSB8CgkJc2VsZi5pbmNsdWRlc0tleShrZXkpLmlmIHsKCQkJbmlsCgkJfSB7CgkJCWFEaWN0aW9uYXJ5LmluY2x1ZGVzS2V5KGtleSkuaWYgewoJCQkJbGV0IGFzc29jaWF0aW9uID0gYURpY3Rpb25hcnkuYXNzb2NpYXRpb25BdChrZXkpOwoJCQkJc2VsZi5hZGQhKGFzc29jaWF0aW9uKTsKCQkJCWFEaWN0aW9uYXJ5LnJlbW92ZUtleSEoa2V5KTsKCQkJCWFzc29jaWF0aW9uCgkJCX0gewoJCQkJc2VsZi5hZGQhKGtleSAtPiBuaWwpOwoJCQkJbmlsCgkJCX0KCQl9Cgl9",
  sl.annotateFunction(function (_self, _key, _aDictionary) {
    /* Statements */
    return _if_3(
      _includesKey_2(_self, _key),
      sl.annotateFunction(function () {
        /* Statements */
        return null;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _includesKey_2(_aDictionary, _key),
          sl.annotateFunction(function () {
            /* Statements */
            let _association = _associationAt_2(_aDictionary, _key);
            _addInPlace_2(_self, _association);
            _removeKeyInPlace_2(_aDictionary, _key);
            return _association;
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            _addInPlace_2(_self, _hyphenMinusGreaterThanSign_2(_key, null));
            return null;
          }, []),
        );
      }, []),
    );
  }, ["self", "key", "aDictionary"]),
], [
  ["do"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCXNlbGYudmFsdWVzRG8oYUZ1bmN0aW9uLzEpCgl9",
  sl.annotateFunction(function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    ); /* Statements */
    return _valuesDo_2(_self, _aFunction_1);
  }, ["self", "aFunction/1"]),
], [
  ["errorValueNotFound"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5lcnJvcignVmFsdWUgbm90IGZvdW5kJykKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _error_2(_self, "Value not found");
  }, ["self"]),
], [
  ["fillFromWithInPlace"],
  ["self", "aCollection", "aFunction/1"],
  "eyA6c2VsZiA6YUNvbGxlY3Rpb24gOmFGdW5jdGlvbi8xIHwKCQlhQ29sbGVjdGlvbi5pc0RpY3Rpb25hcnkuaWYgewoJCQlhQ29sbGVjdGlvbi5hc3NvY2lhdGlvbnNEbyB7IDphc3NvY2lhdGlvbiB8CgkJCQlzZWxmW2Fzc29jaWF0aW9uLmtleV0gOj0gYUZ1bmN0aW9uKGFzc29jaWF0aW9uLnZhbHVlKQoJCQl9CgkJfSB7CgkJCWFDb2xsZWN0aW9uLmRvIHsgOmVsZW1lbnQgfAoJCQkJc2VsZi5hZGQhKGFGdW5jdGlvbihlbGVtZW50KSkKCQkJfQoJCX0KCX0=",
  sl.annotateFunction(function (_self, _aCollection, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aCollection, _aFunction_1",
    ); /* Statements */
    return _if_3(
      _isDictionary_1(_aCollection),
      sl.annotateFunction(function () {
        /* Statements */
        return _associationsDo_2(
          _aCollection,
          sl.annotateFunction(function (_association) {
            /* Statements */
            return _putInPlace_3(
              _self,
              _key_1(_association),
              _aFunction_1(_value_1(_association)),
            );
          }, ["association"]),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _do_2(
          _aCollection,
          sl.annotateFunction(function (_element) {
            /* Statements */
            return _addInPlace_2(_self, _aFunction_1(_element));
          }, ["element"]),
        );
      }, []),
    );
  }, ["self", "aCollection", "aFunction/1"]),
], [
  ["hasEqualElements"],
  ["self", "aDictionary", "aFunction/2"],
  "eyA6c2VsZiA6YURpY3Rpb25hcnkgOmFGdW5jdGlvbi8yIHwKCQkoc2VsZi5zaXplID0gYURpY3Rpb25hcnkuc2l6ZSkuaWYgewoJCQlzZWxmLmtleXMuYWxsU2F0aXNmeSB7IDprZXkgfAoJCQkJYURpY3Rpb25hcnkuYXRJZlByZXNlbnRJZkFic2VudChrZXkpIHsgOnZhbHVlIHwKCQkJCQlhRnVuY3Rpb24oc2VsZltrZXldLCB2YWx1ZSkKCQkJCX0gewoJCQkJCWZhbHNlCgkJCQl9CgkJCX0KCQl9IHsKCQkJZmFsc2UKCQl9Cgl9",
  sl.annotateFunction(function (_self, _aDictionary, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _aDictionary, _aFunction_2",
    ); /* Statements */
    return _if_3(
      _equalsSign_2(_size_1(_self), _size_1(_aDictionary)),
      sl.annotateFunction(function () {
        /* Statements */
        return _allSatisfy_2(
          _keys_1(_self),
          sl.annotateFunction(function (_key) {
            /* Statements */
            return _atIfPresentIfAbsent_4(
              _aDictionary,
              _key,
              sl.annotateFunction(function (_value) {
                /* Statements */
                return _aFunction_2(_at_2(_self, _key), _value);
              }, ["value"]),
              sl.annotateFunction(function () {
                /* Statements */
                return false;
              }, []),
            );
          }, ["key"]),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return false;
      }, []),
    );
  }, ["self", "aDictionary", "aFunction/2"]),
], [
  ["hasEqualElements"],
  ["self", "aDictionary"],
  "eyA6c2VsZiA6YURpY3Rpb25hcnkgfAoJCXNlbGYuaGFzRXF1YWxFbGVtZW50cyhhRGljdGlvbmFyeSwgaXNFcXVhbC8yKQoJfQ==",
  sl.annotateFunction(function (_self, _aDictionary) {
    /* Statements */
    return _hasEqualElements_3(_self, _aDictionary, _isEqual_2);
  }, ["self", "aDictionary"]),
], [
  ["includeInPlace"],
  ["self", "anAssociation"],
  "eyA6c2VsZiA6YW5Bc3NvY2lhdGlvbiB8CgkJc2VsZlthbkFzc29jaWF0aW9uLmtleV0gOj0gYW5Bc3NvY2lhdGlvbi52YWx1ZTsKCQlhbkFzc29jaWF0aW9uCgl9",
  sl.annotateFunction(function (_self, _anAssociation) {
    /* Statements */
    _putInPlace_3(_self, _key_1(_anAssociation), _value_1(_anAssociation));
    return _anAssociation;
  }, ["self", "anAssociation"]),
], [
  ["includeAllInPlace"],
  ["self", "aCollection"],
  "eyA6c2VsZiA6YUNvbGxlY3Rpb24gfAoJCWFDb2xsZWN0aW9uLmFzc29jaWF0aW9uc0RvIHsgOmFuQXNzb2NpYXRpb24gfAoJCQlzZWxmLmluY2x1ZGUhKGFuQXNzb2NpYXRpb24pCgkJfTsKCQlhQ29sbGVjdGlvbgoJfQ==",
  sl.annotateFunction(function (_self, _aCollection) {
    /* Statements */
    _associationsDo_2(
      _aCollection,
      sl.annotateFunction(function (_anAssociation) {
        /* Statements */
        return _includeInPlace_2(_self, _anAssociation);
      }, ["anAssociation"]),
    );
    return _aCollection;
  }, ["self", "aCollection"]),
], [
  ["includesAssociation"],
  ["self", "anAssociation"],
  "eyA6c2VsZiA6YW5Bc3NvY2lhdGlvbiB8CgkJc2VsZi5hdElmUHJlc2VudElmQWJzZW50KGFuQXNzb2NpYXRpb24ua2V5KSB7IDp2YWx1ZSB8CgkJCWFuQXNzb2NpYXRpb24udmFsdWUgPSB2YWx1ZQoJCX0gewoJCQlmYWxzZQoJCX0KCX0=",
  sl.annotateFunction(function (_self, _anAssociation) {
    /* Statements */
    return _atIfPresentIfAbsent_4(
      _self,
      _key_1(_anAssociation),
      sl.annotateFunction(function (_value) {
        /* Statements */
        return _equalsSign_2(_value_1(_anAssociation), _value);
      }, ["value"]),
      sl.annotateFunction(function () {
        /* Statements */
        return false;
      }, []),
    );
  }, ["self", "anAssociation"]),
], [
  ["includesIdentity"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCXdpdGhSZXR1cm4geyA6cmV0dXJuLzEgfAoJCQlzZWxmLmRvIHsgOmVhY2ggfAoJCQkJKGFuT2JqZWN0ID09IGVhY2gpLmlmVHJ1ZSB7CgkJCQkJdHJ1ZS5yZXR1cm4KCQkJCX0KCQkJfTsKCQkJZmFsc2UKCQl9Cgl9",
  sl.annotateFunction(function (_self, _anObject) {
    /* Statements */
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
            _equalsSignEqualsSign_2(_anObject, _each),
            sl.annotateFunction(function () {
              /* Statements */
              return _return_1(true);
            }, []),
          );
        }, ["each"]),
      );
      return false;
    }, ["return/1"]));
  }, ["self", "anObject"]),
], [
  ["includesKey"],
  ["self", "key"],
  "eyA6c2VsZiA6a2V5IHwKCQlzZWxmLmtleXMuaW5jbHVkZXNCeShrZXksIHNlbGYuY29tcGFyYXRvcikKCX0=",
  sl.annotateFunction(function (_self, _key) {
    /* Statements */
    return _includesBy_3(_keys_1(_self), _key, _comparator_1(_self));
  }, ["self", "key"]),
], [
  ["includesKeys"],
  ["self", "aCollection"],
  "eyA6c2VsZiA6YUNvbGxlY3Rpb24gfAoJCWFDb2xsZWN0aW9uLmFsbFNhdGlzZnkgeyA6ZWFjaCB8CgkJCXNlbGYuaW5jbHVkZXNLZXkoZWFjaCkKCQl9Cgl9",
  sl.annotateFunction(function (_self, _aCollection) {
    /* Statements */
    return _allSatisfy_2(
      _aCollection,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _includesKey_2(_self, _each);
      }, ["each"]),
    );
  }, ["self", "aCollection"]),
], [
  ["indices"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5rZXlzCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _keys_1(_self);
  }, ["self"]),
], [
  ["isDictionary"],
  ["unused"],
  "eyA6dW51c2VkIHwKCQl0cnVlCgl9",
  sl.annotateFunction(function (_unused) {
    /* Statements */
    return true;
  }, ["unused"]),
], [
  ["isEqualBy"],
  ["self", "aDictionary", "aFunction/2"],
  "eyA6c2VsZiA6YURpY3Rpb25hcnkgOmFGdW5jdGlvbi8yIHwKCQlzZWxmLnR5cGVOYW1lID0gYURpY3Rpb25hcnkudHlwZU5hbWUgJiB7CgkJCXNlbGYuaGFzRXF1YWxFbGVtZW50cyhhRGljdGlvbmFyeSwgYUZ1bmN0aW9uLzIpCgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _aDictionary, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _aDictionary, _aFunction_2",
    ); /* Statements */
    return _ampersand_2(
      _equalsSign_2(_typeName_1(_self), _typeName_1(_aDictionary)),
      sl.annotateFunction(function () {
        /* Statements */
        return _hasEqualElements_3(_self, _aDictionary, _aFunction_2);
      }, []),
    );
  }, ["self", "aDictionary", "aFunction/2"]),
], [
  ["keyAtValue"],
  ["self", "value"],
  "eyA6c2VsZiA6dmFsdWUgfAoJCXNlbGYua2V5QXRWYWx1ZUlmQWJzZW50KHZhbHVlKSB7CgkJCXNlbGYuZXJyb3JWYWx1ZU5vdEZvdW5kCgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _value) {
    /* Statements */
    return _keyAtValueIfAbsent_3(
      _self,
      _value,
      sl.annotateFunction(function () {
        /* Statements */
        return _errorValueNotFound_1(_self);
      }, []),
    );
  }, ["self", "value"]),
], [
  ["keyAtValueIfAbsent"],
  ["self", "value", "exceptionFunction/0"],
  "eyA6c2VsZiA6dmFsdWUgOmV4Y2VwdGlvbkZ1bmN0aW9uLzAgfAoJCXdpdGhSZXR1cm4geyA6cmV0dXJuLzEgfAoJCQlzZWxmLmFzc29jaWF0aW9uc0RvIHsgOmFzc29jaWF0aW9uIHwKCQkJCSh2YWx1ZSA9IGFzc29jaWF0aW9uLnZhbHVlKS5pZlRydWUgewoJCQkJCWFzc29jaWF0aW9uLmtleS5yZXR1cm4KCQkJCX0KCQkJfTsKCQkJZXhjZXB0aW9uRnVuY3Rpb24oKQoJCX0KCX0=",
  sl.annotateFunction(function (_self, _value, _exceptionFunction_0) {
    sl.splArityCheck(
      _exceptionFunction_0,
      0,
      "Function definition: _self, _value, _exceptionFunction_0",
    ); /* Statements */
    return _withReturn_1(sl.annotateFunction(function (_return_1) {
      sl.splArityCheck(
        _return_1,
        1,
        "Function definition: _return_1",
      ); /* Statements */
      _associationsDo_2(
        _self,
        sl.annotateFunction(function (_association) {
          /* Statements */
          return _ifTrue_2(
            _equalsSign_2(_value, _value_1(_association)),
            sl.annotateFunction(function () {
              /* Statements */
              return _return_1(_key_1(_association));
            }, []),
          );
        }, ["association"]),
      );
      return _exceptionFunction_0();
    }, ["return/1"]));
  }, ["self", "value", "exceptionFunction/0"]),
], [
  ["keySelect"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCWxldCBhbnN3ZXIgPSBzZWxmLm5ldzsKCQlzZWxmLmFzc29jaWF0aW9uc0RvIHsgOmVhY2ggfAoJCQllYWNoLmtleS5hRnVuY3Rpb24uaWZUcnVlIHsKCQkJCWFuc3dlci5hZGQhKGVhY2guY29weSkKCQkJfQoJCX07CgkJYW5zd2VyCgl9",
  sl.annotateFunction(function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    ); /* Statements */
    let _answer = _new_1(_self);
    _associationsDo_2(
      _self,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _ifTrue_2(
          _aFunction_1(_key_1(_each)),
          sl.annotateFunction(function () {
            /* Statements */
            return _addInPlace_2(_answer, _copy_1(_each));
          }, []),
        );
      }, ["each"]),
    );
    return _answer;
  }, ["self", "aFunction/1"]),
], [
  ["keySort"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5hc3NvY2lhdGlvbnMuc29ydE9uIShrZXkvMSkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _sortOnInPlace_2(_associations_1(_self), _key_1);
  }, ["self"]),
], [
  ["keyType"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5rZXlzLmVsZW1lbnRUeXBlCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _elementType_1(_keys_1(_self));
  }, ["self"]),
], [
  ["keysAndEachValue"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGFuc3dlciA9IFtdOwoJCXNlbGYua2V5c0FuZEVhY2hWYWx1ZURvIHsgOmtleSA6dmFsdWUgfAoJCQlhbnN3ZXIuYWRkIShba2V5LCB2YWx1ZV0pCgkJfTsKCQlhbnN3ZXIKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _answer = [];
    _keysAndEachValueDo_2(
      _self,
      sl.annotateFunction(function (_key, _value) {
        /* Statements */
        return _addInPlace_2(_answer, [_key, _value]);
      }, ["key", "value"]),
    );
    return _answer;
  }, ["self"]),
], [
  ["keysAndEachValueDo"],
  ["self", "aFunction/2"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzIgfAoJCXNlbGYua2V5c0FuZFZhbHVlc0RvIHsgOmtleSA6dmFsdWUgfAoJCQl2YWx1ZS5pc0NvbGxlY3Rpb24uaWYgewoJCQkJdmFsdWUuZG8geyA6ZWFjaCB8CgkJCQkJYUZ1bmN0aW9uKGtleSwgZWFjaCkKCQkJCX0KCQkJfSB7CgkJCQlzZWxmLmVycm9yKCdrZXlzQW5kRWFjaFZhbHVlRG86IHZhbHVlIG5vdCBhIGNvbGxlY3Rpb24nKQoJCQl9CgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _aFunction_2",
    ); /* Statements */
    return _keysAndValuesDo_2(
      _self,
      sl.annotateFunction(function (_key, _value) {
        /* Statements */
        return _if_3(
          _isCollection_1(_value),
          sl.annotateFunction(function () {
            /* Statements */
            return _do_2(
              _value,
              sl.annotateFunction(function (_each) {
                /* Statements */
                return _aFunction_2(_key, _each);
              }, ["each"]),
            );
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _error_2(
              _self,
              "keysAndEachValueDo: value not a collection",
            );
          }, []),
        );
      }, ["key", "value"]),
    );
  }, ["self", "aFunction/2"]),
], [
  ["keysAndValues"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGFuc3dlciA9IFtdOwoJCXNlbGYua2V5c0FuZFZhbHVlc0RvIHsgOmtleSA6dmFsdWUgfAoJCQlhbnN3ZXIuYWRkIShba2V5LCB2YWx1ZV0pCgkJfTsKCQlhbnN3ZXIKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _answer = [];
    _keysAndValuesDo_2(
      _self,
      sl.annotateFunction(function (_key, _value) {
        /* Statements */
        return _addInPlace_2(_answer, [_key, _value]);
      }, ["key", "value"]),
    );
    return _answer;
  }, ["self"]),
], [
  ["keysAndValuesCollect"],
  ["self", "aFunction/2"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzIgfAoJCWxldCBhbnN3ZXIgPSBzZWxmLm5ldzsKCQlzZWxmLmtleXNBbmRWYWx1ZXNEbyB7IDprZXkgOnZhbHVlIHwKCQkJYW5zd2VyLmFkZCEoa2V5IC0+IGFGdW5jdGlvbihrZXksIHZhbHVlKSkKCQl9OwoJCWFuc3dlcgoJfQ==",
  sl.annotateFunction(function (_self, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _aFunction_2",
    ); /* Statements */
    let _answer = _new_1(_self);
    _keysAndValuesDo_2(
      _self,
      sl.annotateFunction(function (_key, _value) {
        /* Statements */
        return _addInPlace_2(
          _answer,
          _hyphenMinusGreaterThanSign_2(_key, _aFunction_2(_key, _value)),
        );
      }, ["key", "value"]),
    );
    return _answer;
  }, ["self", "aFunction/2"]),
], [
  ["keysAndValuesDo"],
  ["self", "aFunction/2"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzIgfAoJCXNlbGYudHlwZVJlc3BvbnNpYmlsaXR5KCdARGljdGlvbmFyeT4+a2V5c0FuZFZhbHVlc0RvJykKCX0=",
  sl.annotateFunction(function (_self, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _aFunction_2",
    ); /* Statements */
    return _typeResponsibility_2(_self, "@Dictionary>>keysAndValuesDo");
  }, ["self", "aFunction/2"]),
], [
  ["keysAndValuesRemoveInPlace"],
  ["self", "keyAndValueFunction/2"],
  "eyA6c2VsZiA6a2V5QW5kVmFsdWVGdW5jdGlvbi8yIHwKCQlzZWxmLmFzc29jaWF0aW9uc1JlbW92ZSEgeyA6ZWFjaCB8CgkJCWtleUFuZFZhbHVlRnVuY3Rpb24oZWFjaC5rZXksIGVhY2gudmFsdWUpCgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _keyAndValueFunction_2) {
    sl.splArityCheck(
      _keyAndValueFunction_2,
      2,
      "Function definition: _self, _keyAndValueFunction_2",
    ); /* Statements */
    return _associationsRemoveInPlace_2(
      _self,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _keyAndValueFunction_2(_key_1(_each), _value_1(_each));
      }, ["each"]),
    );
  }, ["self", "keyAndValueFunction/2"]),
], [
  ["keysDo"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCXNlbGYua2V5c0FuZFZhbHVlc0RvIHsgOmtleSA6dmFsdWUgfAoJCQlhRnVuY3Rpb24oa2V5KQoJCX0KCX0=",
  sl.annotateFunction(function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    ); /* Statements */
    return _keysAndValuesDo_2(
      _self,
      sl.annotateFunction(function (_key, _value) {
        /* Statements */
        return _aFunction_1(_key);
      }, ["key", "value"]),
    );
  }, ["self", "aFunction/1"]),
], [
  ["lookup"],
  ["self", "key", "defaultAnswer"],
  "eyA6c2VsZiA6a2V5IDpkZWZhdWx0QW5zd2VyIHwKCQlrZXkuaXNMaXN0LmlmIHsKCQkJa2V5LmNvbGxlY3QgeyA6ZWFjaCB8CgkJCQlzZWxmLmxvb2t1cChlYWNoLCBkZWZhdWx0QW5zd2VyKQoJCQl9CgkJfSB7CgkJCXNlbGYuYXRJZkFic2VudChrZXkpIHsKCQkJCWRlZmF1bHRBbnN3ZXIKCQkJfQoJCX0KCX0=",
  sl.annotateFunction(function (_self, _key, _defaultAnswer) {
    /* Statements */
    return _if_3(
      _isList_1(_key),
      sl.annotateFunction(function () {
        /* Statements */
        return _collect_2(
          _key,
          sl.annotateFunction(function (_each) {
            /* Statements */
            return _lookup_3(_self, _each, _defaultAnswer);
          }, ["each"]),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _atIfAbsent_3(
          _self,
          _key,
          sl.annotateFunction(function () {
            /* Statements */
            return _defaultAnswer;
          }, []),
        );
      }, []),
    );
  }, ["self", "key", "defaultAnswer"]),
], [
  ["putInPlace"],
  ["self", "key", "value"],
  "eyA6c2VsZiA6a2V5IDp2YWx1ZSB8CgkJc2VsZi50eXBlUmVzcG9uc2liaWxpdHkoJ0BEaWN0aW9uYXJ5Pj5wdXQhJykKCX0=",
  sl.annotateFunction(function (_self, _key, _value) {
    /* Statements */
    return _typeResponsibility_2(_self, "@Dictionary>>put!");
  }, ["self", "key", "value"]),
], [
  ["removeInPlace"],
  ["self", "anAssociation"],
  "eyA6c2VsZiA6YW5Bc3NvY2lhdGlvbiB8CgkJc2VsZi5yZW1vdmVBc3NvY2lhdGlvbiEoYW5Bc3NvY2lhdGlvbikKCX0=",
  sl.annotateFunction(function (_self, _anAssociation) {
    /* Statements */
    return _removeAssociationInPlace_2(_self, _anAssociation);
  }, ["self", "anAssociation"]),
], [
  ["removeAllInPlace"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5hc3NvY2lhdGlvbnNSZW1vdmUhIHsgOnVudXNlZEl0ZW0gfAoJCQl0cnVlCgkJfTsKCQluaWwKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    _associationsRemoveInPlace_2(
      _self,
      sl.annotateFunction(function (_unusedItem) {
        /* Statements */
        return true;
      }, ["unusedItem"]),
    );
    return null;
  }, ["self"]),
], [
  ["removeAllSuchThatInPlace"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCXNlbGYuYXNzb2NpYXRpb25zUmVtb3ZlISB7IDplYWNoIHwKCQkJYUZ1bmN0aW9uKGVhY2gudmFsdWUpCgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    ); /* Statements */
    return _associationsRemoveInPlace_2(
      _self,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _aFunction_1(_value_1(_each));
      }, ["each"]),
    );
  }, ["self", "aFunction/1"]),
], [
  ["removeAssociationInPlace"],
  ["self", "oldObject"],
  "eyA6c2VsZiA6b2xkT2JqZWN0IHwKCQlzZWxmLnJlbW92ZUFzc29jaWF0aW9uSWZBYnNlbnQhKG9sZE9iamVjdCkgewoJCQlzZWxmLmVycm9yKCdyZW1vdmVBc3NvY2lhdGlvbiE6IG5vdCBwcmVzZW50JykKCQl9Cgl9",
  sl.annotateFunction(function (_self, _oldObject) {
    /* Statements */
    return _removeAssociationIfAbsentInPlace_3(
      _self,
      _oldObject,
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "removeAssociation!: not present");
      }, []),
    );
  }, ["self", "oldObject"]),
], [
  ["removeAssociationIfAbsentInPlace"],
  ["self", "anAssociation", "whenAbsent/0"],
  "eyA6c2VsZiA6YW5Bc3NvY2lhdGlvbiA6d2hlbkFic2VudC8wIHwKCQlzZWxmLmluY2x1ZGVzQXNzb2NpYXRpb24oYW5Bc3NvY2lhdGlvbikuaWYgewoJCQlzZWxmLnJlbW92ZUtleSEoYW5Bc3NvY2lhdGlvbi5rZXkpCgkJfSB7CgkJCXdoZW5BYnNlbnQoKQoJCX0KCX0=",
  sl.annotateFunction(function (_self, _anAssociation, _whenAbsent_0) {
    sl.splArityCheck(
      _whenAbsent_0,
      0,
      "Function definition: _self, _anAssociation, _whenAbsent_0",
    ); /* Statements */
    return _if_3(
      _includesAssociation_2(_self, _anAssociation),
      sl.annotateFunction(function () {
        /* Statements */
        return _removeKeyInPlace_2(_self, _key_1(_anAssociation));
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _whenAbsent_0();
      }, []),
    );
  }, ["self", "anAssociation", "whenAbsent/0"]),
], [
  ["removeAt", "removeKey"],
  ["self", "key"],
  "eyA6c2VsZiA6a2V5IHwKCQlsZXQgYW5zd2VyID0gc2VsZi5jb3B5OwoJCWFuc3dlci5yZW1vdmVBdCEoa2V5KTsKCQlhbnN3ZXIKCX0=",
  sl.annotateFunction(function (_self, _key) {
    /* Statements */
    let _answer = _copy_1(_self);
    _removeAtInPlace_2(_answer, _key);
    return _answer;
  }, ["self", "key"]),
], [
  ["removeAtInPlace", "removeKeyInPlace"],
  ["self", "key"],
  "eyA6c2VsZiA6a2V5IHwKCQlzZWxmLnJlbW92ZUtleUlmQWJzZW50IShrZXkpIHsKCQkJc2VsZi5lcnJvcignQERpY3Rpb25hcnk+PnJlbW92ZUtleSEnKQoJCX0KCX0=",
  sl.annotateFunction(function (_self, _key) {
    /* Statements */
    return _removeKeyIfAbsentInPlace_3(
      _self,
      _key,
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "@Dictionary>>removeKey!");
      }, []),
    );
  }, ["self", "key"]),
], [
  ["removeAtAllInPlace", "removeAllKeysInPlace"],
  ["self", "keys"],
  "eyA6c2VsZiA6a2V5cyB8CgkJc2VsZi5hc3NvY2lhdGlvbnNSZW1vdmUhIHsgOmVhY2ggfAoJCQlrZXlzLmluY2x1ZGVzKGVhY2gua2V5KQoJCX0KCX0=",
  sl.annotateFunction(function (_self, _keys) {
    /* Statements */
    return _associationsRemoveInPlace_2(
      _self,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _includes_2(_keys, _key_1(_each));
      }, ["each"]),
    );
  }, ["self", "keys"]),
], [
  ["removeIfAbsentInPlace"],
  ["self", "oldObject", "anExceptionFunction/0"],
  "eyA6c2VsZiA6b2xkT2JqZWN0IDphbkV4Y2VwdGlvbkZ1bmN0aW9uLzAgfAoJCXNlbGYuc2hvdWxkTm90SW1wbGVtZW50KCdyZW1vdmVJZkFic2VudCEnKQoJfQ==",
  sl.annotateFunction(function (_self, _oldObject, _anExceptionFunction_0) {
    sl.splArityCheck(
      _anExceptionFunction_0,
      0,
      "Function definition: _self, _oldObject, _anExceptionFunction_0",
    ); /* Statements */
    return _shouldNotImplement_2(_self, "removeIfAbsent!");
  }, ["self", "oldObject", "anExceptionFunction/0"]),
], [
  ["removeKeyIfAbsentInPlace"],
  ["self", "key", "ifAbsent/0"],
  "eyA6c2VsZiA6a2V5IDppZkFic2VudC8wIHwKCQlsZXQgaW5kZXggPSBzZWxmLmtleXMuaW5kZXhPZkJ5KGtleSwgc2VsZi5jb21wYXJhdG9yKTsKCQkoaW5kZXggPSAwKS5pZiB7CgkJCWlmQWJzZW50KCkKCQl9IHsKCQkJc2VsZi5rZXlzLnJlbW92ZUF0IShpbmRleCk7CgkJCXNlbGYudmFsdWVzLnJlbW92ZUF0IShpbmRleCkKCQl9Cgl9",
  sl.annotateFunction(function (_self, _key, _ifAbsent_0) {
    sl.splArityCheck(
      _ifAbsent_0,
      0,
      "Function definition: _self, _key, _ifAbsent_0",
    ); /* Statements */
    let _index = _indexOfBy_3(_keys_1(_self), _key, _comparator_1(_self));
    return _if_3(
      _equalsSign_2(_index, 0n),
      sl.annotateFunction(function () {
        /* Statements */
        return _ifAbsent_0();
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        _removeAtInPlace_2(_keys_1(_self), _index);
        return _removeAtInPlace_2(_values_1(_self), _index);
      }, []),
    );
  }, ["self", "key", "ifAbsent/0"]),
], [
  ["select"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCWxldCBhbnN3ZXIgPSBzZWxmLm5ldzsKCQlzZWxmLmFzc29jaWF0aW9uc0RvIHsgOmVhY2ggfAoJCQllYWNoLnZhbHVlLmFGdW5jdGlvbi5pZlRydWUgewoJCQkJYW5zd2VyLmFkZCEoZWFjaC5jb3B5KQoJCQl9CgkJfTsKCQlhbnN3ZXIKCX0=",
  sl.annotateFunction(function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    ); /* Statements */
    let _answer = _new_1(_self);
    _associationsDo_2(
      _self,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _ifTrue_2(
          _aFunction_1(_value_1(_each)),
          sl.annotateFunction(function () {
            /* Statements */
            return _addInPlace_2(_answer, _copy_1(_each));
          }, []),
        );
      }, ["each"]),
    );
    return _answer;
  }, ["self", "aFunction/1"]),
], [
  ["selectIndices", "selectKeys"],
  ["self", "keys"],
  "eyA6c2VsZiA6a2V5cyB8CgkJc2VsZi5hc3NvY2lhdGlvbnNTZWxlY3QgeyA6ZWFjaCB8CgkJCWtleXMuaW5jbHVkZXNCeShlYWNoLmtleSwgc2VsZi5jb21wYXJhdG9yKQoJCX0KCX0=",
  sl.annotateFunction(function (_self, _keys) {
    /* Statements */
    return _associationsSelect_2(
      _self,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _includesBy_3(_keys, _key_1(_each), _comparator_1(_self));
      }, ["each"]),
    );
  }, ["self", "keys"]),
], [
  ["size"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi50eXBlUmVzcG9uc2liaWxpdHkoJ0BEaWN0aW9uYXJ5Pj5zaXplJykKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _typeResponsibility_2(_self, "@Dictionary>>size");
  }, ["self"]),
], [
  ["storeStringExpression"],
  ["self"],
  "eyA6c2VsZiB8CgkJJyUoJSknLmZvcm1hdCgKCQkJWwoJCQkJc2VsZi50eXBlTmFtZSwKCQkJCXNlbGYuYXNzb2NpYXRpb25zLnN0b3JlU3RyaW5nCgkJCV0KCQkpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _format_2("%(%)", [
      _typeName_1(_self),
      _storeString_1(_associations_1(_self)),
    ]);
  }, ["self"]),
], [
  ["storeStringLiteral"],
  ["self", "empty", "open", "close", "formatKey/1", "join", "formatValue/1"],
  "eyA6c2VsZiA6ZW1wdHkgOm9wZW4gOmNsb3NlIDpmb3JtYXRLZXkvMSA6am9pbiA6Zm9ybWF0VmFsdWUvMSB8CgkJc2VsZi5pc0VtcHR5LmlmIHsKCQkJZW1wdHkKCQl9IHsKCQkJJyUlJScuZm9ybWF0KAoJCQkJWwoJCQkJCW9wZW4sCgkJCQkJc2VsZi5hc3NvY2lhdGlvbnMuY29sbGVjdCB7IDplYWNoIHwKCQkJCQkJJyUlJScuZm9ybWF0KAoJCQkJCQkJWwoJCQkJCQkJCWVhY2gua2V5LmZvcm1hdEtleSwKCQkJCQkJCQlqb2luLAoJCQkJCQkJCWVhY2gudmFsdWUuZm9ybWF0VmFsdWUKCQkJCQkJCV0KCQkJCQkJKQoJCQkJCX0uY29tbWFTZXBhcmF0ZWQsCgkJCQkJY2xvc2UKCQkJCV0KCQkJKQoJCX0KCX0=",
  sl.annotateFunction(
    function (
      _self,
      _empty,
      _open,
      _close,
      _formatKey_1,
      _join,
      _formatValue_1,
    ) {
      sl.splArityCheck(
        _formatKey_1,
        1,
        "Function definition: _self, _empty, _open, _close, _formatKey_1, _join, _formatValue_1",
      );
      sl.splArityCheck(
        _formatValue_1,
        1,
        "Function definition: _self, _empty, _open, _close, _formatKey_1, _join, _formatValue_1",
      ); /* Statements */
      return _if_3(
        _isEmpty_1(_self),
        sl.annotateFunction(function () {
          /* Statements */
          return _empty;
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          return _format_2("%%%", [
            _open,
            _commaSeparated_1(
              _collect_2(
                _associations_1(_self),
                sl.annotateFunction(function (_each) {
                  /* Statements */
                  return _format_2("%%%", [
                    _formatKey_1(_key_1(_each)),
                    _join,
                    _formatValue_1(_value_1(_each)),
                  ]);
                }, ["each"]),
              ),
            ),
            _close,
          ]);
        }, []),
      );
    },
    ["self", "empty", "open", "close", "formatKey/1", "join", "formatValue/1"],
  ),
], [
  ["unaryFunction"],
  ["self"],
  "eyA6c2VsZiB8CgkJeyA6a2V5IHwKCQkJc2VsZi5hdChrZXkpCgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return sl.annotateFunction(function (_key) {
      /* Statements */
      return _at_2(_self, _key);
    }, ["key"]);
  }, ["self"]),
], [
  ["valueSort"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5hc3NvY2lhdGlvbnMuc29ydE9uISh2YWx1ZS8xKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _sortOnInPlace_2(_associations_1(_self), _value_1);
  }, ["self"]),
], [
  ["valueType"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi52YWx1ZXMuZWxlbWVudFR5cGUKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _elementType_1(_values_1(_self));
  }, ["self"]),
], [
  ["valuesDo"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCXNlbGYua2V5c0FuZFZhbHVlc0RvIHsgOmtleSA6dmFsdWUgfAoJCQlhRnVuY3Rpb24odmFsdWUpCgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    ); /* Statements */
    return _keysAndValuesDo_2(
      _self,
      sl.annotateFunction(function (_key, _value) {
        /* Statements */
        return _aFunction_1(_value);
      }, ["key", "value"]),
    );
  }, ["self", "aFunction/1"]),
], [
  ["withIndexCollect"],
  ["self", "aFunction/2"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzIgfAoJCXNlbGYua2V5c0FuZFZhbHVlc0NvbGxlY3QgeyA6a2V5IDp2YWx1ZSB8CgkJCWFGdW5jdGlvbih2YWx1ZSwga2V5KQoJCX0KCX0=",
  sl.annotateFunction(function (_self, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _aFunction_2",
    ); /* Statements */
    return _keysAndValuesCollect_2(
      _self,
      sl.annotateFunction(function (_key, _value) {
        /* Statements */
        return _aFunction_2(_value, _key);
      }, ["key", "value"]),
    );
  }, ["self", "aFunction/2"]),
]]);
_declareMethodList_3(["List"], "Dictionary", [[
  ["keyIntersection"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGtleXMgPSBzZWxmLmNvbGxlY3Qoa2V5cy8xKS5pbnRlcnNlY3Rpb247CgkJc2VsZi5jb2xsZWN0IHsgOmVhY2ggfAoJCQlsZXQgaXRlbSA9IGVhY2gubmV3OwoJCQlrZXlzLmRvIHsgOmtleSB8CgkJCQlpdGVtLmFkZCEoa2V5IC0+IGVhY2guYXQoa2V5KSkKCQkJfTsKCQkJaXRlbQoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _keys = _intersection_1(_collect_2(_self, _keys_1));
    return _collect_2(
      _self,
      sl.annotateFunction(function (_each) {
        /* Statements */
        let _item = _new_1(_each);
        _do_2(
          _keys,
          sl.annotateFunction(function (_key) {
            /* Statements */
            return _addInPlace_2(
              _item,
              _hyphenMinusGreaterThanSign_2(_key, _at_2(_each, _key)),
            );
          }, ["key"]),
        );
        return _item;
      }, ["each"]),
    );
  }, ["self"]),
], [
  ["keyUnion"],
  ["self", "functionOrDictionary"],
  "eyA6c2VsZiA6ZnVuY3Rpb25PckRpY3Rpb25hcnkgfAoJCWxldCBrZXlzID0gU2V0KFtdLCA9PSk7CgkJbGV0IGFGdW5jdGlvbi8xID0gZnVuY3Rpb25PckRpY3Rpb25hcnkudW5hcnlGdW5jdGlvbjsKCQlzZWxmLmRvIHsgOmVhY2ggfAoJCQlrZXlzLmluY2x1ZGVBbGwhKGVhY2gua2V5cykKCQl9OwoJCXNlbGYuY29sbGVjdCB7IDplYWNoIHwKCQkJbGV0IGNvcHkgPSBlYWNoLmNvcHk7CgkJCWtleXMuZG8geyA6a2V5IHwKCQkJCWNvcHkuaW5jbHVkZXNLZXkoa2V5KS5pZkZhbHNlIHsKCQkJCQljb3B5LmFkZCEoa2V5IC0+IGFGdW5jdGlvbihrZXkpKQoJCQkJfQoJCQl9OwoJCQljb3B5CgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _functionOrDictionary) {
    /* Statements */
    let _keys = _Set_2([], _equalsSignEqualsSign_2);
    let _aFunction_1 = _unaryFunction_1(_functionOrDictionary);
    sl.splArityCheck(_aFunction_1, 1, "Initializer: _aFunction_1");
    _do_2(
      _self,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _includeAllInPlace_2(_keys, _keys_1(_each));
      }, ["each"]),
    );
    return _collect_2(
      _self,
      sl.annotateFunction(function (_each) {
        /* Statements */
        let _copy = _copy_1(_each);
        _do_2(
          _keys,
          sl.annotateFunction(function (_key) {
            /* Statements */
            return _ifFalse_2(
              _includesKey_2(_copy, _key),
              sl.annotateFunction(function () {
                /* Statements */
                return _addInPlace_2(
                  _copy,
                  _hyphenMinusGreaterThanSign_2(_key, _aFunction_1(_key)),
                );
              }, []),
            );
          }, ["key"]),
        );
        return _copy;
      }, ["each"]),
    );
  }, ["self", "functionOrDictionary"]),
], [
  ["keyUnion"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5rZXlVbmlvbiB7IDprZXkgfAoJCQlNaXNzaW5nKCdLZXlBYnNlbnQnLCBrZXkpCgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _keyUnion_2(
      _self,
      sl.annotateFunction(function (_key) {
        /* Statements */
        return _Missing_2("KeyAbsent", _key);
      }, ["key"]),
    );
  }, ["self"]),
], [
  ["lookup"],
  ["self", "key", "defaultValue"],
  "eyA6c2VsZiA6a2V5IDpkZWZhdWx0VmFsdWUgfAoJCXNlbGYuY29sbGVjdCB7IDplYWNoIHwKCQkJZWFjaC5sb29rdXAoa2V5LCBkZWZhdWx0VmFsdWUpCgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _key, _defaultValue) {
    /* Statements */
    return _collect_2(
      _self,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _lookup_3(_each, _key, _defaultValue);
      }, ["each"]),
    );
  }, ["self", "key", "defaultValue"]),
], [
  ["merge"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCWxldCBrZXlzID0gc2VsZi5jb2xsZWN0KGtleXMvMSkudW5pb247CgkJbGV0IHZhbHVlcyA9IGtleXMuY29sbGVjdCB7IDprZXkgfAoJCQlsZXQgbGlzdCA9IFtdOwoJCQlzZWxmLmRvIHsgOmVhY2ggfAoJCQkJZWFjaC5pbmNsdWRlc0tleShrZXkpLmlmVHJ1ZSB7CgkJCQkJbGlzdC5hZGQhKGVhY2guYXQoa2V5KSkKCQkJCX0KCQkJfTsKCQkJbGlzdAoJCX07CgkJbGV0IGFuc3dlciA9IHNlbGYuYW55T25lLm5ldzsKCQlrZXlzLndpdGhEbyh2YWx1ZXMpIHsgOmtleSA6dmFsdWUgfAoJCQlhbnN3ZXIuYWRkIShrZXkgLT4gYUZ1bmN0aW9uKHZhbHVlKSkKCQl9OwoJCWFuc3dlcgoJfQ==",
  sl.annotateFunction(function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    ); /* Statements */
    let _keys = _union_1(_collect_2(_self, _keys_1));
    let _values = _collect_2(
      _keys,
      sl.annotateFunction(function (_key) {
        /* Statements */
        let _list = [];
        _do_2(
          _self,
          sl.annotateFunction(function (_each) {
            /* Statements */
            return _ifTrue_2(
              _includesKey_2(_each, _key),
              sl.annotateFunction(function () {
                /* Statements */
                return _addInPlace_2(_list, _at_2(_each, _key));
              }, []),
            );
          }, ["each"]),
        );
        return _list;
      }, ["key"]),
    );
    let _answer = _new_1(_anyOne_1(_self));
    _withDo_3(
      _keys,
      _values,
      sl.annotateFunction(function (_key, _value) {
        /* Statements */
        return _addInPlace_2(
          _answer,
          _hyphenMinusGreaterThanSign_2(_key, _aFunction_1(_value)),
        );
      }, ["key", "value"]),
    );
    return _answer;
  }, ["self", "aFunction/1"]),
], [
  ["merge"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5tZXJnZShpZGVudGl0eS8xKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _merge_2(_self, _identity_1);
  }, ["self"]),
]]);
_declareMethodList_3(["@Collection"], "Dictionary", [[
  ["dictionaryJoin"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pZkVtcHR5IHsKCQkJc2VsZi5lcnJvcignZGljdGlvbmFyeUpvaW46IGVtcHR5IGNvbGxlY3Rpb24nKQoJCX0gewoJCQlsZXQgYW5zd2VyID0gc2VsZi5maXJzdC5jb3B5OwoJCQlzZWxmLmFsbEJ1dEZpcnN0RG8geyA6ZWFjaCB8CgkJCQlhbnN3ZXIuaW5jbHVkZUFsbCEoZWFjaCkKCQkJfTsKCQkJYW5zd2VyCgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _ifEmpty_3(
      _self,
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "dictionaryJoin: empty collection");
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _answer = _copy_1(_first_1(_self));
        _allButFirstDo_2(
          _self,
          sl.annotateFunction(function (_each) {
            /* Statements */
            return _includeAllInPlace_2(_answer, _each);
          }, ["each"]),
        );
        return _answer;
      }, []),
    );
  }, ["self"]),
]]);
