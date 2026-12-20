/*  Requires: System  */

_declareMethodList_3(["System"], "Reflection", [[
  ["addAllTraitMethodsTo"],
  ["self", "aCollection"],
  "eyA6c2VsZiA6YUNvbGxlY3Rpb24gfAoJCXN5c3RlbS50cmFpdERpY3Rpb25hcnkudmFsdWVzLmRvIHsgOnRyYWl0IHwKCQkJdHJhaXQubWV0aG9kRGljdGlvbmFyeS52YWx1ZXMuZG8geyA6bWV0aG9kIHwKCQkJCWFDb2xsZWN0aW9uLmFkZCEobWV0aG9kKQoJCQl9CgkJfQoJfQ==",
  function (_self, _aCollection) {
    return _do_2(_values_1(_traitDictionary_1(_system)), function (_trait) {
      return _do_2(_values_1(_methodDictionary_1(_trait)), function (_method) {
        return _addInPlace_2(_aCollection, _method);
      });
    });
  },
], [
  ["addAllTypeMethodsTo"],
  ["self", "aCollection"],
  "eyA6c2VsZiA6YUNvbGxlY3Rpb24gfAoJCXN5c3RlbS50eXBlRGljdGlvbmFyeS52YWx1ZXMuZG8geyA6dHJhaXQgfAoJCQl0cmFpdC5tZXRob2REaWN0aW9uYXJ5LnZhbHVlcy5kbyB7IDptZXRob2QgfAoJCQkJYUNvbGxlY3Rpb24uYWRkIShtZXRob2QpCgkJCX0KCQl9Cgl9",
  function (_self, _aCollection) {
    return _do_2(_values_1(_typeDictionary_1(_system)), function (_trait) {
      return _do_2(_values_1(_methodDictionary_1(_trait)), function (_method) {
        return _addInPlace_2(_aCollection, _method);
      });
    });
  },
], [
  ["allMethods"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGFuc3dlciA9IFtdOwoJCXN5c3RlbS5hZGRBbGxUcmFpdE1ldGhvZHNUbyhhbnN3ZXIpOwoJCXN5c3RlbS5hZGRBbGxUeXBlTWV0aG9kc1RvKGFuc3dlcik7CgkJYW5zd2VyCgl9",
  function (_self) {
    let _answer = [];
    _addAllTraitMethodsTo_2(_system, _answer);
    _addAllTypeMethodsTo_2(_system, _answer);
    return _answer;
  },
], [
  ["doesTraitImplementMethod"],
  ["self", "traitName", "methodName"],
  "eyA6c2VsZiA6dHJhaXROYW1lIDptZXRob2ROYW1lIHwKCQlzZWxmLnRyYWl0TG9va3VwKHRyYWl0TmFtZSkubWV0aG9kRGljdGlvbmFyeS5hbnlTYXRpc2Z5IHsgOmVhY2ggfAoJCQllYWNoLm5hbWUgPSBtZXRob2ROYW1lCgkJfQoJfQ==",
  function (_self, _traitName, _methodName) {
    return _anySatisfy_2(
      _methodDictionary_1(_traitLookup_2(_self, _traitName)),
      function (_each) {
        return _equalsSign_2(_name_1(_each), _methodName);
      },
    );
  },
], [
  ["doesTypeImplementMethod"],
  ["self", "typeName", "methodName"],
  "eyA6c2VsZiA6dHlwZU5hbWUgOm1ldGhvZE5hbWUgfAoJCXNlbGYudHlwZUxvb2t1cCh0eXBlTmFtZSkubWV0aG9kRGljdGlvbmFyeS5hbnlTYXRpc2Z5IHsgOmVhY2ggfAoJCQllYWNoLm5hbWUgPSBtZXRob2ROYW1lCgkJfQoJfQ==",
  function (_self, _typeName, _methodName) {
    return _anySatisfy_2(
      _methodDictionary_1(_typeLookup_2(_self, _typeName)),
      function (_each) {
        return _equalsSign_2(_name_1(_each), _methodName);
      },
    );
  },
], [
  ["isMethodName"],
  ["self", "aString"],
  "eyA6c2VsZiA6YVN0cmluZyB8CgkJc2VsZi5tZXRob2REaWN0aW9uYXJ5LmluZGljZXMuaW5jbHVkZXMoYVN0cmluZykKCX0=",
  function (_self, _aString) {
    return _includes_2(_indices_1(_methodDictionary_1(_self)), _aString);
  },
], [
  ["isTraitName"],
  ["self", "aString"],
  "eyA6c2VsZiA6YVN0cmluZyB8CgkJc2VsZi50cmFpdERpY3Rpb25hcnkuaW5jbHVkZXNLZXkoYVN0cmluZykKCX0=",
  function (_self, _aString) {
    return _includesKey_2(_traitDictionary_1(_self), _aString);
  },
], [
  ["isTraitOrTypeName"],
  ["self", "aString"],
  "eyA6c2VsZiA6YVN0cmluZyB8CgkJc2VsZi5pc1RyYWl0TmFtZShhU3RyaW5nKSB8IHsKCQkJc2VsZi5pc1R5cGVOYW1lKGFTdHJpbmcpCgkJfQoJfQ==",
  function (_self, _aString) {
    return _verticalLine_2(_isTraitName_2(_self, _aString), function () {
      return _isTypeName_2(_self, _aString);
    });
  },
], [
  ["isTypeName"],
  ["self", "aString"],
  "eyA6c2VsZiA6YVN0cmluZyB8CgkJc2VsZi50eXBlRGljdGlvbmFyeS5pbmNsdWRlc0luZGV4KGFTdHJpbmcpCgl9",
  function (_self, _aString) {
    return _includesIndex_2(_typeDictionary_1(_self), _aString);
  },
], [
  ["methodArities"],
  ["self", "methodName"],
  "eyA6c2VsZiA6bWV0aG9kTmFtZSB8CgkJLyogQXJpdGllcyBtZXRob2ROYW1lIGlzIGltcGxlbWVudGVkIGZvci4gKi8KCQlzZWxmLm1ldGhvZERpY3Rpb25hcnlbbWV0aG9kTmFtZV0uaW5kaWNlcwoJfQ==",
  function (_self, _methodName) {
    return _indices_1(_at_2(_methodDictionary_1(_self), _methodName));
  },
], [
  ["methodDo"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCXNlbGYudHJhaXREaWN0aW9uYXJ5LmRvIHsgOmFUcmFpdCB8CgkJCWFUcmFpdC5tZXRob2REaWN0aW9uYXJ5LmRvIHsgOmFNZXRob2QgfAoJCQkJYU1ldGhvZC5hRnVuY3Rpb24KCQkJfQoJCX07CgkJc2VsZi50eXBlRGljdGlvbmFyeS5kbyB7IDphVHlwZSB8CgkJCWFUeXBlLm1ldGhvZERpY3Rpb25hcnkuZG8geyA6YU1ldGhvZCB8CgkJCQlhTWV0aG9kLmFGdW5jdGlvbgoJCQl9CgkJfQoJfQ==",
  function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    );

    _do_2(_traitDictionary_1(_self), function (_aTrait) {
      return _do_2(_methodDictionary_1(_aTrait), function (_aMethod) {
        return _aFunction_1(_aMethod);
      });
    });
    return _do_2(_typeDictionary_1(_self), function (_aType) {
      return _do_2(_methodDictionary_1(_aType), function (_aMethod) {
        return _aFunction_1(_aMethod);
      });
    });
  },
], [
  ["methodImplementations"],
  ["self", "methodName"],
  "eyA6c2VsZiA6bWV0aG9kTmFtZSB8CgkJLyogSW1wbGVtZW50YXRpb25zIG9mIG1ldGhvZE5hbWUuICovCgkJc2VsZi5pc01ldGhvZE5hbWUobWV0aG9kTmFtZSkuaWYgewoJCQlsZXQgYW5zd2VyID0gSWRlbnRpdHlTZXQoKTsKCQkJbGV0IHRhYmxlID0gc2VsZi5tZXRob2REaWN0aW9uYXJ5W21ldGhvZE5hbWVdOwoJCQl0YWJsZS5kbyB7IDpkaWN0aW9uYXJ5IHwKCQkJCWRpY3Rpb25hcnkuZG8geyA6bWV0aG9kIHwKCQkJCQlhbnN3ZXIudW5jaGVja2VkSW5jbHVkZSEobWV0aG9kKQoJCQkJfQoJCQl9OwoJCQlhbnN3ZXIuTGlzdAoJCX0gewoJCQlzZWxmLmVycm9yKCdTeXN0ZW0+Pm1ldGhvZEltcGxlbWVudGF0aW9uczogbm90IGEgbWV0aG9kTmFtZScsIFttZXRob2ROYW1lXSkKCQl9Cgl9",
  function (_self, _methodName) {
    return _if_3(_isMethodName_2(_self, _methodName), function () {
      let _answer = _IdentitySet_0();
      let _table = _at_2(_methodDictionary_1(_self), _methodName);
      _do_2(_table, function (_dictionary) {
        return _do_2(_dictionary, function (_method) {
          return _uncheckedIncludeInPlace_2(_answer, _method);
        });
      });
      return _List_1(_answer);
    }, function () {
      return _error_3(
        _self,
        "System>>methodImplementations: not a methodName",
        [_methodName],
      );
    });
  },
], [
  ["methodImplementors"],
  ["self", "methodName"],
  "eyA6c2VsZiA6bWV0aG9kTmFtZSB8CgkJc3lzdGVtLm1ldGhvZEltcGxlbWVudGF0aW9ucyhtZXRob2ROYW1lKS5jb2xsZWN0KG9yaWdpbi8xKQoJfQ==",
  function (_self, _methodName) {
    return _collect_2(
      _methodImplementations_2(_system, _methodName),
      _origin_1,
    );
  },
], [
  ["methodList"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5hbGxNZXRob2RzCgl9",
  function (_self) {
    return _allMethods_1(_self);
  },
], [
  ["methodLookupAtSignature"],
  ["self", "signature"],
  "eyA6c2VsZiA6c2lnbmF0dXJlIHwKCQlsZXQgW3R5cGVPclRyYWl0TmFtZSwgcXVhbGlmaWVkTWV0aG9kTmFtZV0gPSBzaWduYXR1cmUucGFyc2VNZXRob2RTaWduYXR1cmU7CgkJbGV0IGRpY3Rpb25hcnkgPSB0eXBlT3JUcmFpdE5hbWUuaXNUcmFpdE5hbWUuaWYgewoJCQlzZWxmLnRyYWl0RGljdGlvbmFyeQoJCX0gewoJCQlzZWxmLnR5cGVEaWN0aW9uYXJ5CgkJfTsKCQlkaWN0aW9uYXJ5WwoJCQl0eXBlT3JUcmFpdE5hbWUKCQldLm1ldGhvZERpY3Rpb25hcnlbCgkJCXF1YWxpZmllZE1ldGhvZE5hbWUKCQldCgl9",
  function (_self, _signature) {
    let __SplVar1 = _assertIsOfSize_2(_parseMethodSignature_1(_signature), 2n);
    let _typeOrTraitName = _at_2(__SplVar1, 1n);
    let _qualifiedMethodName = _at_2(__SplVar1, 2n);
    let _dictionary = _if_3(_isTraitName_1(_typeOrTraitName), function () {
      return _traitDictionary_1(_self);
    }, function () {
      return _typeDictionary_1(_self);
    });
    return _at_2(
      _methodDictionary_1(_at_2(_dictionary, _typeOrTraitName)),
      _qualifiedMethodName,
    );
  },
], [
  ["methodLookupAtType"],
  ["self", "methodName", "arity", "typeName"],
  "eyA6c2VsZiA6bWV0aG9kTmFtZSBTdHJpbmcgOmFyaXR5IEludGVnZXIgOnR5cGVOYW1lIFN0cmluZyB8CgkJc2VsZi5tZXRob2REaWN0aW9uYXJ5W21ldGhvZE5hbWVdW2FyaXR5XVt0eXBlTmFtZV0KCX0=",
  function (_self, _methodName, _arity, _typeName) {
    _methodName = _String_1(_methodName);
    _arity = _Integer_1(_arity);
    _typeName = _String_1(_typeName);
    return _at_2(
      _at_2(_at_2(_methodDictionary_1(_self), _methodName), _arity),
      _typeName,
    );
  },
], [
  ["methodPrintString"],
  ["self", "methodName"],
  "eyA6c2VsZiA6bWV0aG9kTmFtZSB8CgkJLyogUHJpbnQgc3RyaW5nIG9mIGltcGxlbWVudGF0aW9ucyBvZiBtZXRob2ROYW1lLiAqLwoJCWxldCBhbnN3ZXIgPSBbXTsKCQlzZWxmLm1ldGhvZEltcGxlbWVudGF0aW9ucyhtZXRob2ROYW1lKS5kbyB7IDptZXRob2QgfAoJCQlhbnN3ZXIuYWRkISgKCQkJCScrICV7XG5cdCUgJVxufScuZm9ybWF0KAoJCQkJCVsKCQkJCQkJbWV0aG9kLm9yaWdpbi5uYW1lLAoJCQkJCQltZXRob2QubmFtZSwKCQkJCQkJbWV0aG9kLnNvdXJjZUNvZGUKCQkJCQldCgkJCQkpCgkJCSkKCQl9OwoJCWFuc3dlcgoJfQ==",
  function (_self, _methodName) {
    let _answer = [];
    _do_2(_methodImplementations_2(_self, _methodName), function (_method) {
      return _addInPlace_2(
        _answer,
        _format_2("+ %{\n\t% %\n}", [
          _name_1(_origin_1(_method)),
          _name_1(_method),
          _sourceCode_1(_method),
        ]),
      );
    });
    return _answer;
  },
], [
  ["methodSignatures"],
  ["self", "methodName"],
  "eyA6c2VsZiA6bWV0aG9kTmFtZSB8CgkJLyogU2lnbmF0dXJlcyBvZiBlYWNoIGltcGxlbWVudGF0aW9uIG9mIG1ldGhvZE5hbWUuICovCgkJc2VsZi5tZXRob2RJbXBsZW1lbnRhdGlvbnMobWV0aG9kTmFtZSkuY29sbGVjdChzaWduYXR1cmUvMSkKCX0=",
  function (_self, _methodName) {
    return _collect_2(
      _methodImplementations_2(_self, _methodName),
      _signature_1,
    );
  },
], [
  ["methodSourceCodeSearch"],
  ["self", "aString"],
  "eyA6c2VsZiA6YVN0cmluZyB8CgkJbGV0IGFuc3dlciA9IFtdOwoJCXNlbGYubWV0aG9kRG8geyA6YU1ldGhvZCB8CgkJCWFNZXRob2Quc291cmNlQ29kZS5pbmNsdWRlc1N1YnN0cmluZyhhU3RyaW5nKS5pZlRydWUgewoJCQkJYW5zd2VyLmFkZCEoYU1ldGhvZCkKCQkJfQoJCX07CgkJYW5zd2VyCgl9",
  function (_self, _aString) {
    let _answer = [];
    _methodDo_2(_self, function (_aMethod) {
      return _ifTrue_2(
        _includesSubstring_2(_sourceCode_1(_aMethod), _aString),
        function () {
          return _addInPlace_2(_answer, _aMethod);
        },
      );
    });
    return _answer;
  },
], [
  ["methodTraits"],
  ["self", "qualifiedMethodName"],
  "eyA6c2VsZiA6cXVhbGlmaWVkTWV0aG9kTmFtZSB8CgkJc2VsZi50cmFpdERpY3Rpb25hcnkuc2VsZWN0IHsgOmVhY2ggfAoJCQllYWNoLm1ldGhvZERpY3Rpb25hcnkuaW5kaWNlcy5pbmNsdWRlcyhxdWFsaWZpZWRNZXRob2ROYW1lKQoJCX0uaW5kaWNlcwoJfQ==",
  function (_self, _qualifiedMethodName) {
    return _indices_1(_select_2(_traitDictionary_1(_self), function (_each) {
      return _includes_2(
        _indices_1(_methodDictionary_1(_each)),
        _qualifiedMethodName,
      );
    }));
  },
], [
  ["methodTypes"],
  ["self", "qualifiedMethodName"],
  "eyA6c2VsZiA6cXVhbGlmaWVkTWV0aG9kTmFtZSB8CgkJc2VsZi50eXBlRGljdGlvbmFyeS5zZWxlY3QgeyA6ZWFjaCB8CgkJCWVhY2gubWV0aG9kRGljdGlvbmFyeS5pbmRpY2VzLmluY2x1ZGVzKHF1YWxpZmllZE1ldGhvZE5hbWUpCgkJfS5pbmRpY2VzCgl9",
  function (_self, _qualifiedMethodName) {
    return _indices_1(_select_2(_typeDictionary_1(_self), function (_each) {
      return _includes_2(
        _indices_1(_methodDictionary_1(_each)),
        _qualifiedMethodName,
      );
    }));
  },
], [
  ["multipleArityMethodList"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5tZXRob2REaWN0aW9uYXJ5LmluZGljZXMuc2VsZWN0IHsgOm1ldGhvZE5hbWUgfAoJCQlzZWxmLm1ldGhvZEFyaXRpZXMobWV0aG9kTmFtZSkuc2l6ZSA+IDFMCgkJfQoJfQ==",
  function (_self) {
    return _select_2(
      _indices_1(_methodDictionary_1(_self)),
      function (_methodName) {
        return _greaterThanSign_2(
          _size_1(_methodArities_2(_self, _methodName)),
          1n,
        );
      },
    );
  },
], [
  ["onlyZeroArityMethodList"],
  ["self"],
  "eyA6c2VsZiB8CgkJLyogTWV0aG9kcyBpbXBsZW1lbnRlZCBieSB0eXBlTmFtZS4gKi8KCQlzZWxmLm1ldGhvZERpY3Rpb25hcnkuaW5kaWNlcy5zZWxlY3QgeyA6bWV0aG9kTmFtZSB8CgkJCXNlbGYubWV0aG9kQXJpdGllcyhtZXRob2ROYW1lKSA9IFswTF0KCQl9Cgl9",
  function (_self) {
    return _select_2(
      _indices_1(_methodDictionary_1(_self)),
      function (_methodName) {
        return _equalsSign_2(_methodArities_2(_self, _methodName), [0n]);
      },
    );
  },
], [
  ["packageMethods"],
  ["self", "packageName"],
  "eyA6c2VsZiA6cGFja2FnZU5hbWUgfAoJCWxldCBhbnN3ZXIgPSBbXTsKCQlzZWxmLm1ldGhvZERvIHsgOmVhY2ggfAoJCQkoZWFjaC5wYWNrYWdlTmFtZSA9IHBhY2thZ2VOYW1lKS5pZlRydWUgewoJCQkJYW5zd2VyLmFkZCEoZWFjaCkKCQkJfQoJCX07CgkJYW5zd2VyCgl9",
  function (_self, _packageName) {
    let _answer = [];
    _methodDo_2(_self, function (_each) {
      return _ifTrue_2(
        _equalsSign_2(_packageName_1(_each), _packageName),
        function () {
          return _addInPlace_2(_answer, _each);
        },
      );
    });
    return _answer;
  },
], [
  ["packageTraits"],
  ["self", "packageName"],
  "eyA6c2VsZiA6cGFja2FnZU5hbWUgfAoJCXNlbGYudHJhaXREaWN0aW9uYXJ5LnNlbGVjdCB7IDplYWNoIHwKCQkJZWFjaC5wYWNrYWdlTmFtZSA9IHBhY2thZ2VOYW1lCgkJfS52YWx1ZXMKCX0=",
  function (_self, _packageName) {
    return _values_1(_select_2(_traitDictionary_1(_self), function (_each) {
      return _equalsSign_2(_packageName_1(_each), _packageName);
    }));
  },
], [
  ["packageTypes"],
  ["self", "packageName"],
  "eyA6c2VsZiA6cGFja2FnZU5hbWUgfAoJCXNlbGYudHlwZURpY3Rpb25hcnkuc2VsZWN0IHsgOmVhY2ggfAoJCQllYWNoLnBhY2thZ2VOYW1lID0gcGFja2FnZU5hbWUKCQl9Cgl9",
  function (_self, _packageName) {
    return _select_2(_typeDictionary_1(_self), function (_each) {
      return _equalsSign_2(_packageName_1(_each), _packageName);
    });
  },
], [
  ["packageTypes"],
  ["self", "packageName"],
  "eyA6c2VsZiA6cGFja2FnZU5hbWUgfAoJCXNlbGYudHlwZURpY3Rpb25hcnkuc2VsZWN0IHsgOmVhY2ggfAoJCQllYWNoLnBhY2thZ2VOYW1lID0gcGFja2FnZU5hbWUKCQl9LnZhbHVlcwoJfQ==",
  function (_self, _packageName) {
    return _values_1(_select_2(_typeDictionary_1(_self), function (_each) {
      return _equalsSign_2(_packageName_1(_each), _packageName);
    }));
  },
], [
  ["splOperatorPrecedenceTable"],
  ["self"],
  "eyA6c2VsZiB8CgkJKAoJCQknXic6IDMsCgkJCScqJzogMiwKCQkJJy8nOiAyLAoJCQknKyc6IDEsCgkJCSctJzogMQoJCSkKCX0=",
  function (_self) {
    return _Record_1([["^", 3n], ["*", 2n], ["/", 2n], ["+", 1n], ["-", 1n]]);
  },
], [
  ["traitLookup"],
  ["self", "traitName"],
  "eyA6c2VsZiA6dHJhaXROYW1lIHwKCQlzZWxmLmlzVHJhaXROYW1lKHRyYWl0TmFtZSkuaWYgewoJCQlzZWxmLnRyYWl0RGljdGlvbmFyeVt0cmFpdE5hbWVdCgkJfSB7CgkJCXNlbGYuZXJyb3IoJ1N5c3RlbT4+dHJhaXRMb29rdXA6IG5vIHN1Y2ggdHJhaXQnLCBbdHJhaXROYW1lXSkKCQl9Cgl9",
  function (_self, _traitName) {
    return _if_3(_isTraitName_2(_self, _traitName), function () {
      return _at_2(_traitDictionary_1(_self), _traitName);
    }, function () {
      return _error_3(_self, "System>>traitLookup: no such trait", [
        _traitName,
      ]);
    });
  },
], [
  ["traitMethods"],
  ["self", "traitName"],
  "eyA6c2VsZiA6dHJhaXROYW1lIHwKCQlzZWxmLnRyYWl0TG9va3VwKHRyYWl0TmFtZSkubWV0aG9kRGljdGlvbmFyeS52YWx1ZXMKCX0=",
  function (_self, _traitName) {
    return _values_1(_methodDictionary_1(_traitLookup_2(_self, _traitName)));
  },
], [
  ["traitOrType"],
  ["self", "traitOrTypeName"],
  "eyA6c2VsZiA6dHJhaXRPclR5cGVOYW1lIHwKCQlzZWxmLmlzVHlwZU5hbWUodHJhaXRPclR5cGVOYW1lKS5pZiB7CgkJCXNlbGYudHlwZURpY3Rpb25hcnlbdHJhaXRPclR5cGVOYW1lXQoJCX0gewoJCQlzZWxmLmlzVHJhaXROYW1lKHRyYWl0T3JUeXBlTmFtZSkuaWYgewoJCQkJc2VsZi50cmFpdERpY3Rpb25hcnlbdHJhaXRPclR5cGVOYW1lXQoJCQl9IHsKCQkJCXNlbGYuZXJyb3IoJ1N5c3RlbT4+dHJhaXRPclR5cGU6IG5vdCBzdWNoIHRyYWl0IG9yIHR5cGUnLCBbdHJhaXRPclR5cGVOYW1lXSkKCQkJfQoJCX0KCX0=",
  function (_self, _traitOrTypeName) {
    return _if_3(_isTypeName_2(_self, _traitOrTypeName), function () {
      return _at_2(_typeDictionary_1(_self), _traitOrTypeName);
    }, function () {
      return _if_3(_isTraitName_2(_self, _traitOrTypeName), function () {
        return _at_2(_traitDictionary_1(_self), _traitOrTypeName);
      }, function () {
        return _error_3(_self, "System>>traitOrType: not such trait or type", [
          _traitOrTypeName,
        ]);
      });
    });
  },
], [
  ["traitTypes"],
  ["self", "traitName"],
  "eyA6c2VsZiA6dHJhaXROYW1lIHwKCQlzZWxmLmlzVHJhaXROYW1lKHRyYWl0TmFtZSkuaWYgewoJCQlzZWxmLnR5cGVzSW1wbGVtZW50aW5nVHJhaXQodHJhaXROYW1lKQoJCX0gewoJCQlzZWxmLmVycm9yKCdTeXN0ZW0+PnRyYWl0VHlwZXM6IG5vIHN1Y2ggdHJhaXQnLCBbdHJhaXROYW1lXSkKCQl9Cgl9",
  function (_self, _traitName) {
    return _if_3(_isTraitName_2(_self, _traitName), function () {
      return _typesImplementingTrait_2(_self, _traitName);
    }, function () {
      return _error_3(_self, "System>>traitTypes: no such trait", [_traitName]);
    });
  },
], [
  ["typeDirectMethodDictionary"],
  ["self", "typeName"],
  "eyA6c2VsZiA6dHlwZU5hbWUgfAoJCS8qIE1ldGhvZHMgaW1wbGVtZW50ZWQgZGlyZWN0bHkgYXQgdHlwZU5hbWUuICovCgkJc2VsZi50eXBlTG9va3VwKHR5cGVOYW1lKS5tZXRob2REaWN0aW9uYXJ5Cgl9",
  function (_self, _typeName) {
    return _methodDictionary_1(_typeLookup_2(_self, _typeName));
  },
], [
  ["typeInheritedMethodDictionary"],
  ["self", "typeName"],
  "eyA6c2VsZiA6dHlwZU5hbWUgfAoJCS8qIE1ldGhvZHMgaW5oZXJpdGVkIGZyb20gVHJhaXRzIGF0IHR5cGVOYW1lLCBtb3N0IHNwZWNpZmljIG9ubHkuICovCgkJbGV0IGFuc3dlciA9IFJlY29yZCgpOwoJCXNlbGYudHlwZUxvb2t1cCh0eXBlTmFtZSkudHJhaXROYW1lTGlzdC5kbyB7IDp0cmFpdE5hbWUgfAoJCQlzZWxmLnRyYWl0TG9va3VwKHRyYWl0TmFtZSkubWV0aG9kRGljdGlvbmFyeS52YWx1ZXNEbyB7IDptZXRob2QgfAoJCQkJYW5zd2VyW21ldGhvZC5xdWFsaWZpZWROYW1lXSA6PSBtZXRob2QKCQkJfQoJCX07CgkJYW5zd2VyCgl9",
  function (_self, _typeName) {
    let _answer = _Record_0();
    _do_2(
      _traitNameList_1(_typeLookup_2(_self, _typeName)),
      function (_traitName) {
        return _valuesDo_2(
          _methodDictionary_1(_traitLookup_2(_self, _traitName)),
          function (_method) {
            return _putInPlace_3(_answer, _qualifiedName_1(_method), _method);
          },
        );
      },
    );
    return _answer;
  },
], [
  ["typeLookup"],
  ["self", "typeName"],
  "eyA6c2VsZiA6dHlwZU5hbWUgfAoJCXNlbGYuaXNUeXBlTmFtZSh0eXBlTmFtZSkuaWYgewoJCQlzZWxmLnR5cGVEaWN0aW9uYXJ5W3R5cGVOYW1lXQoJCX0gewoJCQlzZWxmLmVycm9yKCdTeXN0ZW0+PnR5cGVMb29rdXA6IG5vdCBhIHR5cGUnLCBbdHlwZU5hbWVdKQoJCX0KCX0=",
  function (_self, _typeName) {
    return _if_3(_isTypeName_2(_self, _typeName), function () {
      return _at_2(_typeDictionary_1(_self), _typeName);
    }, function () {
      return _error_3(_self, "System>>typeLookup: not a type", [_typeName]);
    });
  },
], [
  ["typeMethodDictionary"],
  ["self", "typeName"],
  "eyA6c2VsZiA6dHlwZU5hbWUgfAoJCXNlbGYudHlwZUluaGVyaXRlZE1ldGhvZERpY3Rpb25hcnkodHlwZU5hbWUpCgkJKysKCQlzZWxmLnR5cGVEaXJlY3RNZXRob2REaWN0aW9uYXJ5KHR5cGVOYW1lKQoJfQ==",
  function (_self, _typeName) {
    return _plusSignPlusSign_2(
      _typeInheritedMethodDictionary_2(_self, _typeName),
      _typeDirectMethodDictionary_2(_self, _typeName),
    );
  },
], [
  ["typeTraits"],
  ["self", "typeName"],
  "eyA6c2VsZiA6dHlwZU5hbWUgfAoJCXNlbGYudHlwZUxvb2t1cCh0eXBlTmFtZSkudHJhaXROYW1lTGlzdAoJfQ==",
  function (_self, _typeName) {
    return _traitNameList_1(_typeLookup_2(_self, _typeName));
  },
], [
  ["typesImplementingTrait"],
  ["self", "traitName"],
  "eyA6c2VsZiA6dHJhaXROYW1lIHwKCQlzeXN0ZW0udHlwZURpY3Rpb25hcnkuc2VsZWN0IHsgOmVhY2ggfAoJCQllYWNoLnRyYWl0TmFtZUxpc3QuaW5jbHVkZXModHJhaXROYW1lKQoJCX0ua2V5cwoJfQ==",
  function (_self, _traitName) {
    return _keys_1(_select_2(_typeDictionary_1(_system), function (_each) {
      return _includes_2(_traitNameList_1(_each), _traitName);
    }));
  },
], [
  ["uncategorisedMethods"],
  ["self"],
  "eyA6c2VsZiB8CgkJc3lzdGVtLm1ldGhvZERpY3Rpb25hcnkuaW5kaWNlcy5jb2xsZWN0IHsgOmVhY2ggfAoJCQllYWNoIC0+IHN5c3RlbS5jYXRlZ29yeURpY3Rpb25hcnkuY2F0ZWdvcnlPZignbWV0aG9kJywgZWFjaCkKCQl9LnNlbGVjdCB7IDplYWNoIHwKCQkJZWFjaC52YWx1ZSA9ICcqVW5jYXRlZ29yaXplZConCgkJfS5jb2xsZWN0KGtleS8xKQoJfQ==",
  function (_self) {
    return _collect_2(
      _select_2(
        _collect_2(_indices_1(_methodDictionary_1(_system)), function (_each) {
          return _hyphenMinusGreaterThanSign_2(
            _each,
            _categoryOf_3(_categoryDictionary_1(_system), "method", _each),
          );
        }),
        function (_each) {
          return _equalsSign_2(_value_1(_each), "*Uncategorized*");
        },
      ),
      _key_1,
    );
  },
]]);
_declareMethodList_3(["@Object"], "Reflection", [[
  ["respondsTo"],
  ["self", "aFunction"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uIHwKCQlzeXN0ZW0udHlwZU1ldGhvZERpY3Rpb25hcnkoc2VsZi50eXBlTmFtZSkuYW55U2F0aXNmeSB7IDplYWNoIHwKCQkJZWFjaC5xdWFsaWZpZWROYW1lID0gYUZ1bmN0aW9uLm5hbWUKCQl9Cgl9",
  function (_self, _aFunction) {
    return _anySatisfy_2(
      _typeMethodDictionary_2(_system, _typeName_1(_self)),
      function (_each) {
        return _equalsSign_2(_qualifiedName_1(_each), _name_1(_aFunction));
      },
    );
  },
]]);
_declareMethodList_3(["String"], "Reflection", [[
  ["operatorPrecedence"],
  ["self"],
  "eyA6c2VsZiB8CgkJc3lzdGVtLnNwbE9wZXJhdG9yUHJlY2VkZW5jZVRhYmxlLmF0KHNlbGYpCgl9",
  function (_self) {
    return _at_2(_splOperatorPrecedenceTable_1(_system), _self);
  },
]]);
