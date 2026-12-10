/*  Requires: System  */

_declareMethodList_3(["System"], "Reflection", [[
  ["addAllTraitMethodsTo"],
  ["self", "aCollection"],
  "eyA6c2VsZiA6YUNvbGxlY3Rpb24gfAoJCXN5c3RlbS50cmFpdERpY3Rpb25hcnkudmFsdWVzLmRvIHsgOnRyYWl0IHwKCQkJdHJhaXQubWV0aG9kRGljdGlvbmFyeS52YWx1ZXMuZG8geyA6bWV0aG9kIHwKCQkJCWFDb2xsZWN0aW9uLmFkZCEobWV0aG9kKQoJCQl9CgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _aCollection) {
    /* Statements */
    return _do_2(
      _values_1(_traitDictionary_1(_system)),
      sl.annotateFunction(function (_trait) {
        /* Statements */
        return _do_2(
          _values_1(_methodDictionary_1(_trait)),
          sl.annotateFunction(function (_method) {
            /* Statements */
            return _addInPlace_2(_aCollection, _method);
          }, ["method"]),
        );
      }, ["trait"]),
    );
  }, ["self", "aCollection"]),
], [
  ["addAllTypeMethodsTo"],
  ["self", "aCollection"],
  "eyA6c2VsZiA6YUNvbGxlY3Rpb24gfAoJCXN5c3RlbS50eXBlRGljdGlvbmFyeS52YWx1ZXMuZG8geyA6dHJhaXQgfAoJCQl0cmFpdC5tZXRob2REaWN0aW9uYXJ5LnZhbHVlcy5kbyB7IDptZXRob2QgfAoJCQkJYUNvbGxlY3Rpb24uYWRkIShtZXRob2QpCgkJCX0KCQl9Cgl9",
  sl.annotateFunction(function (_self, _aCollection) {
    /* Statements */
    return _do_2(
      _values_1(_typeDictionary_1(_system)),
      sl.annotateFunction(function (_trait) {
        /* Statements */
        return _do_2(
          _values_1(_methodDictionary_1(_trait)),
          sl.annotateFunction(function (_method) {
            /* Statements */
            return _addInPlace_2(_aCollection, _method);
          }, ["method"]),
        );
      }, ["trait"]),
    );
  }, ["self", "aCollection"]),
], [
  ["allMethods"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGFuc3dlciA9IFtdOwoJCXN5c3RlbS5hZGRBbGxUcmFpdE1ldGhvZHNUbyhhbnN3ZXIpOwoJCXN5c3RlbS5hZGRBbGxUeXBlTWV0aG9kc1RvKGFuc3dlcik7CgkJYW5zd2VyCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _answer = [];
    _addAllTraitMethodsTo_2(_system, _answer);
    _addAllTypeMethodsTo_2(_system, _answer);
    return _answer;
  }, ["self"]),
], [
  ["doesTraitImplementMethod"],
  ["self", "traitName", "methodName"],
  "eyA6c2VsZiA6dHJhaXROYW1lIDptZXRob2ROYW1lIHwKCQlzZWxmLnRyYWl0TG9va3VwKHRyYWl0TmFtZSkubWV0aG9kRGljdGlvbmFyeS5hbnlTYXRpc2Z5IHsgOmVhY2ggfAoJCQllYWNoLm5hbWUgPSBtZXRob2ROYW1lCgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _traitName, _methodName) {
    /* Statements */
    return _anySatisfy_2(
      _methodDictionary_1(_traitLookup_2(_self, _traitName)),
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _equalsSign_2(_name_1(_each), _methodName);
      }, ["each"]),
    );
  }, ["self", "traitName", "methodName"]),
], [
  ["doesTypeImplementMethod"],
  ["self", "typeName", "methodName"],
  "eyA6c2VsZiA6dHlwZU5hbWUgOm1ldGhvZE5hbWUgfAoJCXNlbGYudHlwZUxvb2t1cCh0eXBlTmFtZSkubWV0aG9kRGljdGlvbmFyeS5hbnlTYXRpc2Z5IHsgOmVhY2ggfAoJCQllYWNoLm5hbWUgPSBtZXRob2ROYW1lCgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _typeName, _methodName) {
    /* Statements */
    return _anySatisfy_2(
      _methodDictionary_1(_typeLookup_2(_self, _typeName)),
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _equalsSign_2(_name_1(_each), _methodName);
      }, ["each"]),
    );
  }, ["self", "typeName", "methodName"]),
], [
  ["isMethodName"],
  ["self", "aString"],
  "eyA6c2VsZiA6YVN0cmluZyB8CgkJc2VsZi5tZXRob2REaWN0aW9uYXJ5LmluZGljZXMuaW5jbHVkZXMoYVN0cmluZykKCX0=",
  sl.annotateFunction(function (_self, _aString) {
    /* Statements */
    return _includes_2(_indices_1(_methodDictionary_1(_self)), _aString);
  }, ["self", "aString"]),
], [
  ["isTraitName"],
  ["self", "aString"],
  "eyA6c2VsZiA6YVN0cmluZyB8CgkJc2VsZi50cmFpdERpY3Rpb25hcnkuaW5jbHVkZXNJbmRleChhU3RyaW5nKQoJfQ==",
  sl.annotateFunction(function (_self, _aString) {
    /* Statements */
    return _includesIndex_2(_traitDictionary_1(_self), _aString);
  }, ["self", "aString"]),
], [
  ["isTraitOrTypeName"],
  ["self", "aString"],
  "eyA6c2VsZiA6YVN0cmluZyB8CgkJc2VsZi5pc1RyYWl0TmFtZShhU3RyaW5nKSB8IHsKCQkJc2VsZi5pc1R5cGVOYW1lKGFTdHJpbmcpCgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _aString) {
    /* Statements */
    return _verticalLine_2(
      _isTraitName_2(_self, _aString),
      sl.annotateFunction(function () {
        /* Statements */
        return _isTypeName_2(_self, _aString);
      }, []),
    );
  }, ["self", "aString"]),
], [
  ["isTypeName"],
  ["self", "aString"],
  "eyA6c2VsZiA6YVN0cmluZyB8CgkJc2VsZi50eXBlRGljdGlvbmFyeS5pbmNsdWRlc0luZGV4KGFTdHJpbmcpCgl9",
  sl.annotateFunction(function (_self, _aString) {
    /* Statements */
    return _includesIndex_2(_typeDictionary_1(_self), _aString);
  }, ["self", "aString"]),
], [
  ["methodArities"],
  ["self", "methodName"],
  "eyA6c2VsZiA6bWV0aG9kTmFtZSB8CgkJLyogQXJpdGllcyBtZXRob2ROYW1lIGlzIGltcGxlbWVudGVkIGZvci4gKi8KCQlzZWxmLm1ldGhvZERpY3Rpb25hcnlbbWV0aG9kTmFtZV0uaW5kaWNlcwoJfQ==",
  sl.annotateFunction(function (_self, _methodName) {
    /* Statements */
    return _indices_1(_at_2(_methodDictionary_1(_self), _methodName));
  }, ["self", "methodName"]),
], [
  ["methodDo"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCXNlbGYudHJhaXREaWN0aW9uYXJ5LmRvIHsgOmFUcmFpdCB8CgkJCWFUcmFpdC5tZXRob2REaWN0aW9uYXJ5LmRvIHsgOmFNZXRob2QgfAoJCQkJYU1ldGhvZC5hRnVuY3Rpb24KCQkJfQoJCX07CgkJc2VsZi50eXBlRGljdGlvbmFyeS5kbyB7IDphVHlwZSB8CgkJCWFUeXBlLm1ldGhvZERpY3Rpb25hcnkuZG8geyA6YU1ldGhvZCB8CgkJCQlhTWV0aG9kLmFGdW5jdGlvbgoJCQl9CgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    ); /* Statements */
    _do_2(
      _traitDictionary_1(_self),
      sl.annotateFunction(function (_aTrait) {
        /* Statements */
        return _do_2(
          _methodDictionary_1(_aTrait),
          sl.annotateFunction(function (_aMethod) {
            /* Statements */
            return _aFunction_1(_aMethod);
          }, ["aMethod"]),
        );
      }, ["aTrait"]),
    );
    return _do_2(
      _typeDictionary_1(_self),
      sl.annotateFunction(function (_aType) {
        /* Statements */
        return _do_2(
          _methodDictionary_1(_aType),
          sl.annotateFunction(function (_aMethod) {
            /* Statements */
            return _aFunction_1(_aMethod);
          }, ["aMethod"]),
        );
      }, ["aType"]),
    );
  }, ["self", "aFunction/1"]),
], [
  ["methodImplementations"],
  ["self", "methodName"],
  "eyA6c2VsZiA6bWV0aG9kTmFtZSB8CgkJLyogSW1wbGVtZW50YXRpb25zIG9mIG1ldGhvZE5hbWUuICovCgkJc2VsZi5pc01ldGhvZE5hbWUobWV0aG9kTmFtZSkuaWYgewoJCQlsZXQgYW5zd2VyID0gSWRlbnRpdHlTZXQoKTsKCQkJbGV0IHRhYmxlID0gc2VsZi5tZXRob2REaWN0aW9uYXJ5W21ldGhvZE5hbWVdOwoJCQl0YWJsZS5kbyB7IDpkaWN0aW9uYXJ5IHwKCQkJCWRpY3Rpb25hcnkuZG8geyA6bWV0aG9kIHwKCQkJCQlhbnN3ZXIudW5jaGVja2VkSW5jbHVkZSEobWV0aG9kKQoJCQkJfQoJCQl9OwoJCQlhbnN3ZXIuTGlzdAoJCX0gewoJCQlzZWxmLmVycm9yKCdTeXN0ZW0+Pm1ldGhvZEltcGxlbWVudGF0aW9uczogbm90IGEgbWV0aG9kTmFtZScsIFttZXRob2ROYW1lXSkKCQl9Cgl9",
  sl.annotateFunction(function (_self, _methodName) {
    /* Statements */
    return _if_3(
      _isMethodName_2(_self, _methodName),
      sl.annotateFunction(function () {
        /* Statements */
        let _answer = _IdentitySet_0();
        let _table = _at_2(_methodDictionary_1(_self), _methodName);
        _do_2(
          _table,
          sl.annotateFunction(function (_dictionary) {
            /* Statements */
            return _do_2(
              _dictionary,
              sl.annotateFunction(function (_method) {
                /* Statements */
                return _uncheckedIncludeInPlace_2(_answer, _method);
              }, ["method"]),
            );
          }, ["dictionary"]),
        );
        return _List_1(_answer);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_3(
          _self,
          "System>>methodImplementations: not a methodName",
          [_methodName],
        );
      }, []),
    );
  }, ["self", "methodName"]),
], [
  ["methodImplementors"],
  ["self", "methodName"],
  "eyA6c2VsZiA6bWV0aG9kTmFtZSB8CgkJc3lzdGVtLm1ldGhvZEltcGxlbWVudGF0aW9ucyhtZXRob2ROYW1lKS5jb2xsZWN0KG9yaWdpbi8xKQoJfQ==",
  sl.annotateFunction(function (_self, _methodName) {
    /* Statements */
    return _collect_2(
      _methodImplementations_2(_system, _methodName),
      _origin_1,
    );
  }, ["self", "methodName"]),
], [
  ["methodList"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5hbGxNZXRob2RzCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _allMethods_1(_self);
  }, ["self"]),
], [
  ["methodLookupAtSignature"],
  ["self", "signature"],
  "eyA6c2VsZiA6c2lnbmF0dXJlIHwKCQlsZXQgW3R5cGVPclRyYWl0TmFtZSwgcXVhbGlmaWVkTWV0aG9kTmFtZV0gPSBzaWduYXR1cmUucGFyc2VNZXRob2RTaWduYXR1cmU7CgkJbGV0IGRpY3Rpb25hcnkgPSB0eXBlT3JUcmFpdE5hbWUuaXNUcmFpdE5hbWUuaWYgewoJCQlzZWxmLnRyYWl0RGljdGlvbmFyeQoJCX0gewoJCQlzZWxmLnR5cGVEaWN0aW9uYXJ5CgkJfTsKCQlkaWN0aW9uYXJ5WwoJCQl0eXBlT3JUcmFpdE5hbWUKCQldLm1ldGhvZERpY3Rpb25hcnlbCgkJCXF1YWxpZmllZE1ldGhvZE5hbWUKCQldCgl9",
  sl.annotateFunction(function (_self, _signature) {
    /* Statements */
    let __SplVar1 = _assertIsOfSize_2(_parseMethodSignature_1(_signature), 2n);
    let _typeOrTraitName = _at_2(__SplVar1, 1n);
    let _qualifiedMethodName = _at_2(__SplVar1, 2n);
    let _dictionary = _if_3(
      _isTraitName_1(_typeOrTraitName),
      sl.annotateFunction(function () {
        /* Statements */
        return _traitDictionary_1(_self);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _typeDictionary_1(_self);
      }, []),
    );
    return _at_2(
      _methodDictionary_1(_at_2(_dictionary, _typeOrTraitName)),
      _qualifiedMethodName,
    );
  }, ["self", "signature"]),
], [
  ["methodLookupAtType"],
  ["self", "methodName", "arity", "typeName"],
  "eyA6c2VsZiA6bWV0aG9kTmFtZSBTdHJpbmcgOmFyaXR5IFNtYWxsSW50ZWdlciA6dHlwZU5hbWUgU3RyaW5nIHwKCQlzZWxmLm1ldGhvZERpY3Rpb25hcnlbbWV0aG9kTmFtZV1bYXJpdHldW3R5cGVOYW1lXQoJfQ==",
  sl.annotateFunction(function (_self, _methodName, _arity, _typeName) {
    /* Statements */
    _methodName = _String_1(_methodName);
    _arity = _SmallInteger_1(_arity);
    _typeName = _String_1(_typeName);
    return _at_2(
      _at_2(_at_2(_methodDictionary_1(_self), _methodName), _arity),
      _typeName,
    );
  }, ["self", "methodName", "arity", "typeName"]),
], [
  ["methodPrintString"],
  ["self", "methodName"],
  "eyA6c2VsZiA6bWV0aG9kTmFtZSB8CgkJLyogUHJpbnQgc3RyaW5nIG9mIGltcGxlbWVudGF0aW9ucyBvZiBtZXRob2ROYW1lLiAqLwoJCWxldCBhbnN3ZXIgPSBbXTsKCQlzZWxmLm1ldGhvZEltcGxlbWVudGF0aW9ucyhtZXRob2ROYW1lKS5kbyB7IDptZXRob2QgfAoJCQlhbnN3ZXIuYWRkISgKCQkJCScrICV7XG5cdCUgJVxufScuZm9ybWF0KAoJCQkJCVsKCQkJCQkJbWV0aG9kLm9yaWdpbi5uYW1lLAoJCQkJCQltZXRob2QubmFtZSwKCQkJCQkJbWV0aG9kLnNvdXJjZUNvZGUKCQkJCQldCgkJCQkpCgkJCSkKCQl9OwoJCWFuc3dlcgoJfQ==",
  sl.annotateFunction(function (_self, _methodName) {
    /* Statements */
    let _answer = [];
    _do_2(
      _methodImplementations_2(_self, _methodName),
      sl.annotateFunction(function (_method) {
        /* Statements */
        return _addInPlace_2(
          _answer,
          _format_2("+ %{\n\t% %\n}", [
            _name_1(_origin_1(_method)),
            _name_1(_method),
            _sourceCode_1(_method),
          ]),
        );
      }, ["method"]),
    );
    return _answer;
  }, ["self", "methodName"]),
], [
  ["methodSignatures"],
  ["self", "methodName"],
  "eyA6c2VsZiA6bWV0aG9kTmFtZSB8CgkJLyogU2lnbmF0dXJlcyBvZiBlYWNoIGltcGxlbWVudGF0aW9uIG9mIG1ldGhvZE5hbWUuICovCgkJc2VsZi5tZXRob2RJbXBsZW1lbnRhdGlvbnMobWV0aG9kTmFtZSkuY29sbGVjdChzaWduYXR1cmUvMSkKCX0=",
  sl.annotateFunction(function (_self, _methodName) {
    /* Statements */
    return _collect_2(
      _methodImplementations_2(_self, _methodName),
      _signature_1,
    );
  }, ["self", "methodName"]),
], [
  ["methodSourceCodeSearch"],
  ["self", "aString"],
  "eyA6c2VsZiA6YVN0cmluZyB8CgkJbGV0IGFuc3dlciA9IFtdOwoJCXNlbGYubWV0aG9kRG8geyA6YU1ldGhvZCB8CgkJCWFNZXRob2Quc291cmNlQ29kZS5pbmNsdWRlc1N1YnN0cmluZyhhU3RyaW5nKS5pZlRydWUgewoJCQkJYW5zd2VyLmFkZCEoYU1ldGhvZCkKCQkJfQoJCX07CgkJYW5zd2VyCgl9",
  sl.annotateFunction(function (_self, _aString) {
    /* Statements */
    let _answer = [];
    _methodDo_2(
      _self,
      sl.annotateFunction(function (_aMethod) {
        /* Statements */
        return _ifTrue_2(
          _includesSubstring_2(_sourceCode_1(_aMethod), _aString),
          sl.annotateFunction(function () {
            /* Statements */
            return _addInPlace_2(_answer, _aMethod);
          }, []),
        );
      }, ["aMethod"]),
    );
    return _answer;
  }, ["self", "aString"]),
], [
  ["methodTraits"],
  ["self", "qualifiedMethodName"],
  "eyA6c2VsZiA6cXVhbGlmaWVkTWV0aG9kTmFtZSB8CgkJc2VsZi50cmFpdERpY3Rpb25hcnkuc2VsZWN0IHsgOmVhY2ggfAoJCQllYWNoLm1ldGhvZERpY3Rpb25hcnkuaW5kaWNlcy5pbmNsdWRlcyhxdWFsaWZpZWRNZXRob2ROYW1lKQoJCX0uaW5kaWNlcwoJfQ==",
  sl.annotateFunction(function (_self, _qualifiedMethodName) {
    /* Statements */
    return _indices_1(
      _select_2(
        _traitDictionary_1(_self),
        sl.annotateFunction(function (_each) {
          /* Statements */
          return _includes_2(
            _indices_1(_methodDictionary_1(_each)),
            _qualifiedMethodName,
          );
        }, ["each"]),
      ),
    );
  }, ["self", "qualifiedMethodName"]),
], [
  ["methodTypes"],
  ["self", "qualifiedMethodName"],
  "eyA6c2VsZiA6cXVhbGlmaWVkTWV0aG9kTmFtZSB8CgkJc2VsZi50eXBlRGljdGlvbmFyeS5zZWxlY3QgeyA6ZWFjaCB8CgkJCWVhY2gubWV0aG9kRGljdGlvbmFyeS5pbmRpY2VzLmluY2x1ZGVzKHF1YWxpZmllZE1ldGhvZE5hbWUpCgkJfS5pbmRpY2VzCgl9",
  sl.annotateFunction(function (_self, _qualifiedMethodName) {
    /* Statements */
    return _indices_1(
      _select_2(
        _typeDictionary_1(_self),
        sl.annotateFunction(function (_each) {
          /* Statements */
          return _includes_2(
            _indices_1(_methodDictionary_1(_each)),
            _qualifiedMethodName,
          );
        }, ["each"]),
      ),
    );
  }, ["self", "qualifiedMethodName"]),
], [
  ["multipleArityMethodList"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5tZXRob2REaWN0aW9uYXJ5LmluZGljZXMuc2VsZWN0IHsgOm1ldGhvZE5hbWUgfAoJCQlzZWxmLm1ldGhvZEFyaXRpZXMobWV0aG9kTmFtZSkuc2l6ZSA+IDEKCQl9Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _select_2(
      _indices_1(_methodDictionary_1(_self)),
      sl.annotateFunction(function (_methodName) {
        /* Statements */
        return _greaterThanSign_2(
          _size_1(_methodArities_2(_self, _methodName)),
          1n,
        );
      }, ["methodName"]),
    );
  }, ["self"]),
], [
  ["onlyZeroArityMethodList"],
  ["self"],
  "eyA6c2VsZiB8CgkJLyogTWV0aG9kcyBpbXBsZW1lbnRlZCBieSB0eXBlTmFtZS4gKi8KCQlzZWxmLm1ldGhvZERpY3Rpb25hcnkuaW5kaWNlcy5zZWxlY3QgeyA6bWV0aG9kTmFtZSB8CgkJCXNlbGYubWV0aG9kQXJpdGllcyhtZXRob2ROYW1lKSA9IFswXQoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _select_2(
      _indices_1(_methodDictionary_1(_self)),
      sl.annotateFunction(function (_methodName) {
        /* Statements */
        return _equalsSign_2(_methodArities_2(_self, _methodName), [0n]);
      }, ["methodName"]),
    );
  }, ["self"]),
], [
  ["packageMethods"],
  ["self", "packageName"],
  "eyA6c2VsZiA6cGFja2FnZU5hbWUgfAoJCWxldCBhbnN3ZXIgPSBbXTsKCQlzZWxmLm1ldGhvZERvIHsgOmVhY2ggfAoJCQkoZWFjaC5wYWNrYWdlTmFtZSA9IHBhY2thZ2VOYW1lKS5pZlRydWUgewoJCQkJYW5zd2VyLmFkZCEoZWFjaCkKCQkJfQoJCX07CgkJYW5zd2VyCgl9",
  sl.annotateFunction(function (_self, _packageName) {
    /* Statements */
    let _answer = [];
    _methodDo_2(
      _self,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _ifTrue_2(
          _equalsSign_2(_packageName_1(_each), _packageName),
          sl.annotateFunction(function () {
            /* Statements */
            return _addInPlace_2(_answer, _each);
          }, []),
        );
      }, ["each"]),
    );
    return _answer;
  }, ["self", "packageName"]),
], [
  ["packageTraits"],
  ["self", "packageName"],
  "eyA6c2VsZiA6cGFja2FnZU5hbWUgfAoJCXNlbGYudHJhaXREaWN0aW9uYXJ5LnNlbGVjdCB7IDplYWNoIHwKCQkJZWFjaC5wYWNrYWdlTmFtZSA9IHBhY2thZ2VOYW1lCgkJfS52YWx1ZXMKCX0=",
  sl.annotateFunction(function (_self, _packageName) {
    /* Statements */
    return _values_1(
      _select_2(
        _traitDictionary_1(_self),
        sl.annotateFunction(function (_each) {
          /* Statements */
          return _equalsSign_2(_packageName_1(_each), _packageName);
        }, ["each"]),
      ),
    );
  }, ["self", "packageName"]),
], [
  ["packageTypes"],
  ["self", "packageName"],
  "eyA6c2VsZiA6cGFja2FnZU5hbWUgfAoJCXNlbGYudHlwZURpY3Rpb25hcnkuc2VsZWN0IHsgOmVhY2ggfAoJCQllYWNoLnBhY2thZ2VOYW1lID0gcGFja2FnZU5hbWUKCQl9Cgl9",
  sl.annotateFunction(function (_self, _packageName) {
    /* Statements */
    return _select_2(
      _typeDictionary_1(_self),
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _equalsSign_2(_packageName_1(_each), _packageName);
      }, ["each"]),
    );
  }, ["self", "packageName"]),
], [
  ["packageTypes"],
  ["self", "packageName"],
  "eyA6c2VsZiA6cGFja2FnZU5hbWUgfAoJCXNlbGYudHlwZURpY3Rpb25hcnkuc2VsZWN0IHsgOmVhY2ggfAoJCQllYWNoLnBhY2thZ2VOYW1lID0gcGFja2FnZU5hbWUKCQl9LnZhbHVlcwoJfQ==",
  sl.annotateFunction(function (_self, _packageName) {
    /* Statements */
    return _values_1(
      _select_2(
        _typeDictionary_1(_self),
        sl.annotateFunction(function (_each) {
          /* Statements */
          return _equalsSign_2(_packageName_1(_each), _packageName);
        }, ["each"]),
      ),
    );
  }, ["self", "packageName"]),
], [
  ["splOperatorPrecedenceTable"],
  ["self"],
  "eyA6c2VsZiB8CgkJKAoJCQknXic6IDMsCgkJCScqJzogMiwKCQkJJy8nOiAyLAoJCQknKyc6IDEsCgkJCSctJzogMQoJCSkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _Record_1([["^", 3n], ["*", 2n], ["/", 2n], ["+", 1n], ["-", 1n]]);
  }, ["self"]),
], [
  ["traitLookup"],
  ["self", "traitName"],
  "eyA6c2VsZiA6dHJhaXROYW1lIHwKCQlzZWxmLmlzVHJhaXROYW1lKHRyYWl0TmFtZSkuaWYgewoJCQlzZWxmLnRyYWl0RGljdGlvbmFyeVt0cmFpdE5hbWVdCgkJfSB7CgkJCXNlbGYuZXJyb3IoJ1N5c3RlbT4+dHJhaXRMb29rdXA6IG5vIHN1Y2ggdHJhaXQnLCBbdHJhaXROYW1lXSkKCQl9Cgl9",
  sl.annotateFunction(function (_self, _traitName) {
    /* Statements */
    return _if_3(
      _isTraitName_2(_self, _traitName),
      sl.annotateFunction(function () {
        /* Statements */
        return _at_2(_traitDictionary_1(_self), _traitName);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_3(_self, "System>>traitLookup: no such trait", [
          _traitName,
        ]);
      }, []),
    );
  }, ["self", "traitName"]),
], [
  ["traitMethods"],
  ["self", "traitName"],
  "eyA6c2VsZiA6dHJhaXROYW1lIHwKCQlzZWxmLnRyYWl0TG9va3VwKHRyYWl0TmFtZSkubWV0aG9kRGljdGlvbmFyeS52YWx1ZXMKCX0=",
  sl.annotateFunction(function (_self, _traitName) {
    /* Statements */
    return _values_1(_methodDictionary_1(_traitLookup_2(_self, _traitName)));
  }, ["self", "traitName"]),
], [
  ["traitOrType"],
  ["self", "traitOrTypeName"],
  "eyA6c2VsZiA6dHJhaXRPclR5cGVOYW1lIHwKCQlzZWxmLmlzVHlwZU5hbWUodHJhaXRPclR5cGVOYW1lKS5pZiB7CgkJCXNlbGYudHlwZURpY3Rpb25hcnlbdHJhaXRPclR5cGVOYW1lXQoJCX0gewoJCQlzZWxmLmlzVHJhaXROYW1lKHRyYWl0T3JUeXBlTmFtZSkuaWYgewoJCQkJc2VsZi50cmFpdERpY3Rpb25hcnlbdHJhaXRPclR5cGVOYW1lXQoJCQl9IHsKCQkJCXNlbGYuZXJyb3IoJ1N5c3RlbT4+dHJhaXRPclR5cGU6IG5vdCBzdWNoIHRyYWl0IG9yIHR5cGUnLCBbdHJhaXRPclR5cGVOYW1lXSkKCQkJfQoJCX0KCX0=",
  sl.annotateFunction(function (_self, _traitOrTypeName) {
    /* Statements */
    return _if_3(
      _isTypeName_2(_self, _traitOrTypeName),
      sl.annotateFunction(function () {
        /* Statements */
        return _at_2(_typeDictionary_1(_self), _traitOrTypeName);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _isTraitName_2(_self, _traitOrTypeName),
          sl.annotateFunction(function () {
            /* Statements */
            return _at_2(_traitDictionary_1(_self), _traitOrTypeName);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _error_3(
              _self,
              "System>>traitOrType: not such trait or type",
              [_traitOrTypeName],
            );
          }, []),
        );
      }, []),
    );
  }, ["self", "traitOrTypeName"]),
], [
  ["traitTypes"],
  ["self", "traitName"],
  "eyA6c2VsZiA6dHJhaXROYW1lIHwKCQlzZWxmLmlzVHJhaXROYW1lKHRyYWl0TmFtZSkuaWYgewoJCQlzZWxmLnR5cGVzSW1wbGVtZW50aW5nVHJhaXQodHJhaXROYW1lKQoJCX0gewoJCQlzZWxmLmVycm9yKCdTeXN0ZW0+PnRyYWl0VHlwZXM6IG5vIHN1Y2ggdHJhaXQnLCBbdHJhaXROYW1lXSkKCQl9Cgl9",
  sl.annotateFunction(function (_self, _traitName) {
    /* Statements */
    return _if_3(
      _isTraitName_2(_self, _traitName),
      sl.annotateFunction(function () {
        /* Statements */
        return _typesImplementingTrait_2(_self, _traitName);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_3(_self, "System>>traitTypes: no such trait", [
          _traitName,
        ]);
      }, []),
    );
  }, ["self", "traitName"]),
], [
  ["typeDirectMethodDictionary"],
  ["self", "typeName"],
  "eyA6c2VsZiA6dHlwZU5hbWUgfAoJCS8qIE1ldGhvZHMgaW1wbGVtZW50ZWQgZGlyZWN0bHkgYXQgdHlwZU5hbWUuICovCgkJc2VsZi50eXBlTG9va3VwKHR5cGVOYW1lKS5tZXRob2REaWN0aW9uYXJ5Cgl9",
  sl.annotateFunction(function (_self, _typeName) {
    /* Statements */
    return _methodDictionary_1(_typeLookup_2(_self, _typeName));
  }, ["self", "typeName"]),
], [
  ["typeInheritedMethodDictionary"],
  ["self", "typeName"],
  "eyA6c2VsZiA6dHlwZU5hbWUgfAoJCS8qIE1ldGhvZHMgaW5oZXJpdGVkIGZyb20gVHJhaXRzIGF0IHR5cGVOYW1lLCBtb3N0IHNwZWNpZmljIG9ubHkuICovCgkJbGV0IGFuc3dlciA9IFJlY29yZCgpOwoJCXNlbGYudHlwZUxvb2t1cCh0eXBlTmFtZSkudHJhaXROYW1lTGlzdC5kbyB7IDp0cmFpdE5hbWUgfAoJCQlzZWxmLnRyYWl0TG9va3VwKHRyYWl0TmFtZSkubWV0aG9kRGljdGlvbmFyeS52YWx1ZXNEbyB7IDptZXRob2QgfAoJCQkJYW5zd2VyW21ldGhvZC5xdWFsaWZpZWROYW1lXSA6PSBtZXRob2QKCQkJfQoJCX07CgkJYW5zd2VyCgl9",
  sl.annotateFunction(function (_self, _typeName) {
    /* Statements */
    let _answer = _Record_0();
    _do_2(
      _traitNameList_1(_typeLookup_2(_self, _typeName)),
      sl.annotateFunction(function (_traitName) {
        /* Statements */
        return _valuesDo_2(
          _methodDictionary_1(_traitLookup_2(_self, _traitName)),
          sl.annotateFunction(function (_method) {
            /* Statements */
            return _putInPlace_3(_answer, _qualifiedName_1(_method), _method);
          }, ["method"]),
        );
      }, ["traitName"]),
    );
    return _answer;
  }, ["self", "typeName"]),
], [
  ["typeLookup"],
  ["self", "typeName"],
  "eyA6c2VsZiA6dHlwZU5hbWUgfAoJCXNlbGYuaXNUeXBlTmFtZSh0eXBlTmFtZSkuaWYgewoJCQlzZWxmLnR5cGVEaWN0aW9uYXJ5W3R5cGVOYW1lXQoJCX0gewoJCQlzZWxmLmVycm9yKCdTeXN0ZW0+PnR5cGVMb29rdXA6IG5vdCBhIHR5cGUnLCBbdHlwZU5hbWVdKQoJCX0KCX0=",
  sl.annotateFunction(function (_self, _typeName) {
    /* Statements */
    return _if_3(
      _isTypeName_2(_self, _typeName),
      sl.annotateFunction(function () {
        /* Statements */
        return _at_2(_typeDictionary_1(_self), _typeName);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_3(_self, "System>>typeLookup: not a type", [_typeName]);
      }, []),
    );
  }, ["self", "typeName"]),
], [
  ["typeMethodDictionary"],
  ["self", "typeName"],
  "eyA6c2VsZiA6dHlwZU5hbWUgfAoJCXNlbGYudHlwZUluaGVyaXRlZE1ldGhvZERpY3Rpb25hcnkodHlwZU5hbWUpCgkJKysKCQlzZWxmLnR5cGVEaXJlY3RNZXRob2REaWN0aW9uYXJ5KHR5cGVOYW1lKQoJfQ==",
  sl.annotateFunction(function (_self, _typeName) {
    /* Statements */
    return _plusSignPlusSign_2(
      _typeInheritedMethodDictionary_2(_self, _typeName),
      _typeDirectMethodDictionary_2(_self, _typeName),
    );
  }, ["self", "typeName"]),
], [
  ["typeTraits"],
  ["self", "typeName"],
  "eyA6c2VsZiA6dHlwZU5hbWUgfAoJCXNlbGYudHlwZUxvb2t1cCh0eXBlTmFtZSkudHJhaXROYW1lTGlzdAoJfQ==",
  sl.annotateFunction(function (_self, _typeName) {
    /* Statements */
    return _traitNameList_1(_typeLookup_2(_self, _typeName));
  }, ["self", "typeName"]),
], [
  ["typesImplementingTrait"],
  ["self", "traitName"],
  "eyA6c2VsZiA6dHJhaXROYW1lIHwKCQlzeXN0ZW0udHlwZURpY3Rpb25hcnkuc2VsZWN0IHsgOmVhY2ggfAoJCQllYWNoLnRyYWl0TmFtZUxpc3QuaW5jbHVkZXModHJhaXROYW1lKQoJCX0uaW5kaWNlcwoJfQ==",
  sl.annotateFunction(function (_self, _traitName) {
    /* Statements */
    return _indices_1(
      _select_2(
        _typeDictionary_1(_system),
        sl.annotateFunction(function (_each) {
          /* Statements */
          return _includes_2(_traitNameList_1(_each), _traitName);
        }, ["each"]),
      ),
    );
  }, ["self", "traitName"]),
], [
  ["uncategorisedMethods"],
  ["self"],
  "eyA6c2VsZiB8CgkJc3lzdGVtLm1ldGhvZERpY3Rpb25hcnkuaW5kaWNlcy5jb2xsZWN0IHsgOmVhY2ggfAoJCQllYWNoIC0+IHN5c3RlbS5jYXRlZ29yeURpY3Rpb25hcnkuY2F0ZWdvcnlPZignbWV0aG9kJywgZWFjaCkKCQl9LnNlbGVjdCB7IDplYWNoIHwKCQkJZWFjaC52YWx1ZSA9ICcqVW5jYXRlZ29yaXplZConCgkJfS5jb2xsZWN0KGtleS8xKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _collect_2(
      _select_2(
        _collect_2(
          _indices_1(_methodDictionary_1(_system)),
          sl.annotateFunction(function (_each) {
            /* Statements */
            return _hyphenMinusGreaterThanSign_2(
              _each,
              _categoryOf_3(_categoryDictionary_1(_system), "method", _each),
            );
          }, ["each"]),
        ),
        sl.annotateFunction(function (_each) {
          /* Statements */
          return _equalsSign_2(_value_1(_each), "*Uncategorized*");
        }, ["each"]),
      ),
      _key_1,
    );
  }, ["self"]),
]]);
_declareMethodList_3(["@Object"], "Reflection", [[
  ["respondsTo"],
  ["self", "aFunction"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uIHwKCQlzeXN0ZW0udHlwZU1ldGhvZERpY3Rpb25hcnkoc2VsZi50eXBlTmFtZSkuYW55U2F0aXNmeSB7IDplYWNoIHwKCQkJZWFjaC5xdWFsaWZpZWROYW1lID0gYUZ1bmN0aW9uLm5hbWUKCQl9Cgl9",
  sl.annotateFunction(function (_self, _aFunction) {
    /* Statements */
    return _anySatisfy_2(
      _typeMethodDictionary_2(_system, _typeName_1(_self)),
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _equalsSign_2(_qualifiedName_1(_each), _name_1(_aFunction));
      }, ["each"]),
    );
  }, ["self", "aFunction"]),
]]);
_declareMethodList_3(["String"], "Reflection", [[
  ["operatorPrecedence"],
  ["self"],
  "eyA6c2VsZiB8CgkJc3lzdGVtLnNwbE9wZXJhdG9yUHJlY2VkZW5jZVRhYmxlLmF0KHNlbGYpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _at_2(_splOperatorPrecedenceTable_1(_system), _self);
  }, ["self"]),
]]);
