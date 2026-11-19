sl.addTrait("@Object", "Object");

sl.addMethodToExistingTrait(
  "@Object",
  "Object",
  "abbreviatedPrintString",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _withIndefiniteArticle_1(_typeName_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tself.typeName.withIndefiniteArticle\n\t}",
);

sl.addMethodToExistingTrait(
  "@Object",
  "Object",
  "assert",
  ["self", "aString", "aBlock/0"],
  sl.annotateFunction(function (_self, _aString, _aBlock_0) {
    sl.splArityCheck(
      _aBlock_0,
      0,
      "Block definition: _self, _aString, _aBlock_0",
    ); /* Statements */
    return _if_3(
      _aBlock_0(),
      sl.annotateFunction(function () {
        /* Statements */
        return _self;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_3(_self, "Assertion failed", [_aString]);
      }, []),
    );
  }, ["self", "aString", "aBlock/0"]),
  "{ :self :aString :aBlock/0 |\n\t\taBlock().if {\n\t\t\tself\n\t\t} {\n\t\t\tself.error('Assertion failed', [aString])\n\t\t}\n\t}",
);

sl.addMethodToExistingTrait(
  "@Object",
  "Object",
  "assert",
  ["self", "aBlock/0"],
  sl.annotateFunction(function (_self, _aBlock_0) {
    sl.splArityCheck(
      _aBlock_0,
      0,
      "Block definition: _self, _aBlock_0",
    ); /* Statements */
    return _assert_3(_self, "*unknown context*", _aBlock_0);
  }, ["self", "aBlock/0"]),
  "{ :self :aBlock/0 |\n\t\tself.assert('*unknown context*', aBlock/0)\n\t}",
);

sl.addMethodToExistingTrait(
  "@Object",
  "Object",
  "caseOf",
  ["self", "aCollection", "otherwise/0"],
  sl.annotateFunction(function (_self, _aCollection, _otherwise_0) {
    sl.splArityCheck(
      _otherwise_0,
      0,
      "Block definition: _self, _aCollection, _otherwise_0",
    ); /* Statements */
    return _withReturn_1(sl.annotateFunction(function (_return_1) {
      sl.splArityCheck(
        _return_1,
        1,
        "Block definition: _return_1",
      ); /* Statements */
      _associationsDo_2(
        _aCollection,
        sl.annotateFunction(function (_each) {
          /* Statements */
          return _ifTrue_2(
            _equalsSign_2(_key_1(_each), _self),
            sl.annotateFunction(function () {
              /* Statements */
              let _f_0 = _value_1(_each);
              sl.splArityCheck(_f_0, 0, "Initializer: _f_0");
              return _return_1(_f_0());
            }, []),
          );
        }, ["each"]),
      );
      return _otherwise_0();
    }, ["return/1"]));
  }, ["self", "aCollection", "otherwise/0"]),
  "{ :self :aCollection :otherwise/0 |\n\t\twithReturn { :return/1 |\n\t\t\taCollection.associationsDo { :each |\n\t\t\t\t(each.key = self).ifTrue {\n\t\t\t\t\tlet f/0 = each.value;\n\t\t\t\t\tf().return\n\t\t\t\t}\n\t\t\t};\n\t\t\totherwise()\n\t\t}\n\t}",
);

sl.addMethodToExistingTrait(
  "@Object",
  "Object",
  "caseOf",
  ["self", "aCollection"],
  sl.annotateFunction(function (_self, _aCollection) {
    /* Statements */
    return _caseOf_3(
      _self,
      _aCollection,
      sl.annotateFunction(function () {
        /* Statements */
        return _caseOfError_1(_self);
      }, []),
    );
  }, ["self", "aCollection"]),
  "{ :self :aCollection |\n\t\tself.caseOf(aCollection) {\n\t\t\tself.caseOfError\n\t\t}\n\t}",
);

sl.addMethodToExistingTrait(
  "@Object",
  "Object",
  "caseOfError",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _error_2(
      _self,
      "@Object>>caseOfError: case not found and no otherwise clause",
    );
  }, ["self"]),
  "{ :self |\n\t\tself.error('@Object>>caseOfError: case not found and no otherwise clause')\n\t}",
);

sl.addMethodToExistingTrait(
  "@Object",
  "Object",
  "concisePrintString",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _printString_1(_self);
  }, ["self"]),
  "{ :self |\n\t\tself.printString\n\t}",
);

sl.addMethodToExistingTrait(
  "@Object",
  "Object",
  "constant",
  ["self", "argumentCount"],
  sl.annotateFunction(function (_self, _argumentCount) {
    /* Statements */
    return _caseOf_2(_argumentCount, [
      _hyphenMinusGreaterThanSign_2(
        0n,
        sl.annotateFunction(function () {
          /* Statements */
          return sl.annotateFunction(function () {
            /* Statements */
            return _self;
          }, []);
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        1n,
        sl.annotateFunction(function () {
          /* Statements */
          return sl.annotateFunction(function (_unusedObject) {
            /* Statements */
            return _self;
          }, ["unusedObject"]);
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        2n,
        sl.annotateFunction(function () {
          /* Statements */
          return sl.annotateFunction(
            function (_unusedFirstArgument, _unusedSecondArgument) {
              /* Statements */
              return _self;
            },
            ["unusedFirstArgument", "unusedSecondArgument"],
          );
        }, []),
      ),
    ]);
  }, ["self", "argumentCount"]),
  "{ :self :argumentCount |\n\t\targumentCount.caseOf(\n\t\t\t[\n\t\t\t\t0 -> {\n\t\t\t\t\t{\n\t\t\t\t\t\tself\n\t\t\t\t\t}\n\t\t\t\t},\n\t\t\t\t1 -> {\n\t\t\t\t\t{ :unusedObject |\n\t\t\t\t\t\tself\n\t\t\t\t\t}\n\t\t\t\t},\n\t\t\t\t2 -> {\n\t\t\t\t\t{ :unusedFirstArgument :unusedSecondArgument |\n\t\t\t\t\t\tself\n\t\t\t\t\t}\n\t\t\t\t}\n\t\t\t]\n\t\t)\n\t}",
);

sl.addMethodToExistingTrait(
  "@Object",
  "Object",
  "constant",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _constant_2(_self, 1n);
  }, ["self"]),
  "{ :self |\n\t\tself.constant(1)\n\t}",
);

sl.addMethodToExistingTrait(
  "@Object",
  "Object",
  "displayString",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _concisePrintString_1(_self);
  }, ["self"]),
  "{ :self |\n\t\tself.concisePrintString\n\t}",
);

sl.addMethodToExistingTrait(
  "@Object",
  "Object",
  "error",
  ["self", "message", "parameters"],
  sl.annotateFunction(function (_self, _message, _parameters) {
    /* Statements */
    return _signal_1(_errorValue_3(_self, _message, _parameters));
  }, ["self", "message", "parameters"]),
  "{ :self :message :parameters |\n\t\tself.errorValue(message, parameters).signal\n\t}",
);

sl.addMethodToExistingTrait(
  "@Object",
  "Object",
  "error",
  ["self", "message"],
  sl.annotateFunction(function (_self, _message) {
    /* Statements */
    return _error_3(_self, _message, []);
  }, ["self", "message"]),
  "{ :self :message |\n\t\tself.error(message, [])\n\t}",
);

sl.addMethodToExistingTrait(
  "@Object",
  "Object",
  "errorMessage",
  ["self", "message", "parameters"],
  sl.annotateFunction(function (_self, _message, _parameters) {
    /* Statements */
    return _format_2("%: %: %: (%)", [
      _typeName_1(_self),
      _message,
      _printString_1(_parameters),
      _printStringLimitedTo_2(_self, 16n),
    ]);
  }, ["self", "message", "parameters"]),
  "{ :self :message :parameters |\n\t\t'%: %: %: (%)'.format(\n\t\t\t[\n\t\t\t\tself.typeName,\n\t\t\t\tmessage,\n\t\t\t\tparameters.printString,\n\t\t\t\tself.printStringLimitedTo(16)\n\t\t\t]\n\t\t)\n\t}",
);

sl.addMethodToExistingTrait(
  "@Object",
  "Object",
  "errorValue",
  ["self", "message", "parameters"],
  sl.annotateFunction(function (_self, _message, _parameters) {
    /* Statements */
    let _description = _errorMessage_3(_self, _message, _parameters);
    return _Error_1(_description);
  }, ["self", "message", "parameters"]),
  "{ :self :message :parameters |\n\t\tlet description = self.errorMessage(message, parameters);\n\t\tError(description)\n\t}",
);

sl.addMethodToExistingTrait(
  "@Object",
  "Object",
  "identity",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _self;
  }, ["self"]),
  "{ :self |\n\t\tself\n\t}",
);

sl.addMethodToExistingTrait(
  "@Object",
  "Object",
  "initializeInPlace",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _self;
  }, ["self"]),
  "{ :self |\n\t\tself\n\t}",
);

sl.addMethodToExistingTrait(
  "@Object",
  "Object",
  "inspectAsList",
  ["self", "maxIndices"],
  sl.annotateFunction(function (_self, _maxIndices) {
    /* Statements */
    return _catenate_1([
      [_hyphenMinusGreaterThanSign_2("Type", _typeDefinition_1(_self))],
      _slotList_1(_self),
      _pseudoSlotList_1(_self),
      _if_3(
        _isIndexable_1(_self),
        sl.annotateFunction(function () {
          /* Statements */
          return _collect_2(
            _take_2(_indices_1(_self), _maxIndices),
            sl.annotateFunction(function (_each) {
              /* Statements */
              return _hyphenMinusGreaterThanSign_2(
                _displayString_1(_each),
                _at_2(_self, _each),
              );
            }, ["each"]),
          );
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          return [];
        }, []),
      ),
    ]);
  }, ["self", "maxIndices"]),
  "{ :self :maxIndices |\n\t\t[\n\t\t\t['Type' -> self.typeDefinition],\n\t\t\tself.slotList,\n\t\t\tself.pseudoSlotList,\n\t\t\tself.isIndexable.if {\n\t\t\t\tself\n\t\t\t\t.indices\n\t\t\t\t.take(maxIndices)\n\t\t\t\t.collect { :each |\n\t\t\t\t\teach.displayString -> self[each]\n\t\t\t\t}\n\t\t\t} {\n\t\t\t\t[]\n\t\t\t}\n\t\t].catenate\n\t}",
);

sl.addMethodToExistingTrait(
  "@Object",
  "Object",
  "isBinary",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return false;
  }, ["self"]),
  "{ :self |\n\t\tfalse\n\t}",
);

sl.addMethodToExistingTrait(
  "@Object",
  "Object",
  "isIdentical",
  ["self", "anObject"],
  sl.annotateFunction(function (_self, _anObject) {
    /* Primitive */
    return _self === _anObject;
  }, ["self", "anObject"]),
  "{ :self :anObject |\n\t\t<primitive:\n\t\treturn _self === _anObject;\n\t\t>\n\t}",
);

sl.addMethodToExistingTrait(
  "@Object",
  "Object",
  "equalsSignEqualsSign",
  ["self", "anObject"],
  sl.annotateFunction(function (_self, _anObject) {
    /* Primitive */
    return _self === _anObject;
  }, ["self", "anObject"]),
  "{ :self :anObject |\n\t\t<primitive:\n\t\treturn _self === _anObject;\n\t\t>\n\t}",
);

sl.addMethodToExistingTrait(
  "@Object",
  "Object",
  "isImmediate",
  ["unused"],
  sl.annotateFunction(function (_unused) {
    /* Statements */
    return false;
  }, ["unused"]),
  "{ :unused |\n\t\tfalse\n\t}",
);

sl.addMethodToExistingTrait(
  "@Object",
  "Object",
  "isJson",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return false;
  }, ["self"]),
  "{ :self |\n\t\tfalse\n\t}",
);

sl.addMethodToExistingTrait(
  "@Object",
  "Object",
  "isLiteral",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return false;
  }, ["self"]),
  "{ :self |\n\t\tfalse\n\t}",
);

sl.addMethodToExistingTrait(
  "@Object",
  "Object",
  "isNonidentical",
  ["self", "anObject"],
  sl.annotateFunction(function (_self, _anObject) {
    /* Primitive */
    return _self !== _anObject;
  }, ["self", "anObject"]),
  "{ :self :anObject |\n\t\t<primitive:\n\t\treturn _self !== _anObject;\n\t\t>\n\t}",
);

sl.addMethodToExistingTrait(
  "@Object",
  "Object",
  "exclamationMarkEqualsSignEqualsSign",
  ["self", "anObject"],
  sl.annotateFunction(function (_self, _anObject) {
    /* Primitive */
    return _self !== _anObject;
  }, ["self", "anObject"]),
  "{ :self :anObject |\n\t\t<primitive:\n\t\treturn _self !== _anObject;\n\t\t>\n\t}",
);

sl.addMethodToExistingTrait(
  "@Object",
  "Object",
  "leftIdentity",
  ["self", "anObject"],
  sl.annotateFunction(function (_self, _anObject) {
    /* Statements */
    return _self;
  }, ["self", "anObject"]),
  "{ :self :anObject |\n\t\tself\n\t}",
);

sl.addMethodToExistingTrait(
  "@Object",
  "Object",
  "notificationMessage",
  ["self", "message"],
  sl.annotateFunction(function (_self, _message) {
    /* Statements */
    return _format_2("%: %: (%)", [
      _typeName_1(_self),
      _message,
      _printStringLimitedTo_2(_self, 16n),
    ]);
  }, ["self", "message"]),
  "{ :self :message |\n\t\t'%: %: (%)'.format(\n\t\t\t[\n\t\t\t\tself.typeName,\n\t\t\t\tmessage,\n\t\t\t\tself.printStringLimitedTo(16)\n\t\t\t]\n\t\t)\n\t}",
);

sl.addMethodToExistingTrait(
  "@Object",
  "Object",
  "notify",
  ["self", "message"],
  sl.annotateFunction(function (_self, _message) {
    /* Statements */
    _printLine_2(_system, _notificationMessage_2(_self, _message));
    return _self;
  }, ["self", "message"]),
  "{ :self :message |\n\t\tsystem.printLine(self.notificationMessage(message));\n\t\tself\n\t}",
);

sl.addMethodToExistingTrait(
  "@Object",
  "Object",
  "perform",
  ["self", "aString"],
  sl.annotateFunction(function (_self, _aString) {
    /* Statements */
    let _f_1 = _block_1(
      _methodLookupAtType_4(_system, _aString, 1n, _typeName_1(_self)),
    );
    sl.splArityCheck(_f_1, 1, "Initializer: _f_1");
    return _f_1(_self);
  }, ["self", "aString"]),
  "{ :self :aString |\n\t\tlet f/1 = system.methodLookupAtType(aString, 1, self.typeName).block;\n\t\tf(self)\n\t}",
);

sl.addMethodToExistingTrait(
  "@Object",
  "Object",
  "perform",
  ["self", "aString", "aValue"],
  sl.annotateFunction(function (_self, _aString, _aValue) {
    /* Statements */
    let _f_2 = _block_1(
      _methodLookupAtType_4(_system, _aString, 2n, _typeName_1(_self)),
    );
    sl.splArityCheck(_f_2, 2, "Initializer: _f_2");
    return _f_2(_self, _aValue);
  }, ["self", "aString", "aValue"]),
  "{ :self :aString :aValue |\n\t\tlet f/2 = system.methodLookupAtType(aString, 2, self.typeName).block;\n\t\tf(self, aValue)\n\t}",
);

sl.addMethodToExistingTrait(
  "@Object",
  "Object",
  "primitiveIdentity",
  ["self", "anObject"],
  sl.annotateFunction(function (_self, _anObject) {
    /* Primitive */
    return _self === _anObject;
  }, ["self", "anObject"]),
  "{ :self :anObject |\n\t\t<primitive:\n\t\treturn _self === _anObject;\n\t\t>\n\t}",
);

sl.addMethodToExistingTrait(
  "@Object",
  "Object",
  "primitiveObjectDeepCopy",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return structuredClone(_self);
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\treturn structuredClone(_self);\n\t\t>\n\t}",
);

sl.addMethodToExistingTrait(
  "@Object",
  "Object",
  "primitiveObjectShallowCopy",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return Object.assign({}, _self);
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\treturn Object.assign({}, _self);\n\t\t>\n\t}",
);

sl.addMethodToExistingTrait(
  "@Object",
  "Object",
  "printString",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _withIndefiniteArticle_1(_typeName_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tself.typeName.withIndefiniteArticle\n\t}",
);

sl.addMethodToExistingTrait(
  "@Object",
  "Object",
  "printStringLimitedTo",
  ["self", "count"],
  sl.annotateFunction(function (_self, _count) {
    /* Statements */
    let _answer = _printString_1(_self);
    return _if_3(
      _greaterThanSign_2(_size_1(_answer), _count),
      sl.annotateFunction(function () {
        /* Statements */
        return _abbreviateTo_2(_answer, _count);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _answer;
      }, []),
    );
  }, ["self", "count"]),
  "{ :self :count |\n\t\tlet answer = self.printString;\n\t\t(answer.size > count).if {\n\t\t\tanswer.abbreviateTo(count)\n\t\t} {\n\t\t\tanswer\n\t\t}\n\t}",
);

sl.addMethodToExistingTrait(
  "@Object",
  "Object",
  "pseudoSlotList",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _collect_2(
      _pseudoSlotNameList_1(_self),
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _hyphenMinusGreaterThanSign_2(_each, _perform_2(_self, _each));
      }, ["each"]),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.pseudoSlotNameList.collect { :each |\n\t\t\teach -> self.perform(each)\n\t\t}\n\t}",
);

sl.addMethodToExistingTrait(
  "@Object",
  "Object",
  "pseudoSlotNameList",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return [];
  }, ["self"]),
  "{ :self |\n\t\t[]\n\t}",
);

sl.addMethodToExistingTrait(
  "@Object",
  "Object",
  "rightIdentity",
  ["self", "anObject"],
  sl.annotateFunction(function (_self, _anObject) {
    /* Statements */
    return _anObject;
  }, ["self", "anObject"]),
  "{ :self :anObject |\n\t\tanObject\n\t}",
);

sl.addMethodToExistingTrait(
  "@Object",
  "Object",
  "slotList",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _collect_2(
      _slotNameList_1(_typeDefinition_1(_self)),
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _hyphenMinusGreaterThanSign_2(_each, _perform_2(_self, _each));
      }, ["each"]),
    );
  }, ["self"]),
  "{ :self |\n\t\tself\n\t\t.typeDefinition\n\t\t.slotNameList\n\t\t.collect { :each |\n\t\t\teach -> self.perform(each)\n\t\t}\n\t}",
);

sl.addMethodToExistingTrait(
  "@Object",
  "Object",
  "slotNameList",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _slotNameList_1(_typeDefinition_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tself.typeDefinition.slotNameList\n\t}",
);

sl.addMethodToExistingTrait(
  "@Object",
  "Object",
  "slotValueList",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _collect_2(
      _slotNameList_1(_typeDefinition_1(_self)),
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _uncheckedSlotRead_2(_self, _each);
      }, ["each"]),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.typeDefinition.slotNameList.collect { :each |\n\t\t\tself.uncheckedSlotRead(each)\n\t\t}\n\t}",
);

sl.addMethodToExistingTrait(
  "@Object",
  "Object",
  "then",
  ["self", "aBlock/1"],
  sl.annotateFunction(function (_self, _aBlock_1) {
    sl.splArityCheck(
      _aBlock_1,
      1,
      "Block definition: _self, _aBlock_1",
    ); /* Statements */
    return _aBlock_1(_self);
  }, ["self", "aBlock/1"]),
  "{ :self :aBlock/1 |\n\t\tself.aBlock\n\t}",
);

sl.addMethodToExistingTrait(
  "@Object",
  "Object",
  "typeDefinition",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _typeLookup_2(_system, _typeName_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tsystem.typeLookup(self.typeName)\n\t}",
);

sl.addMethodToExistingTrait(
  "@Object",
  "Object",
  "typeName",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return sl.splTypeName(_self);
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\treturn sl.splTypeName(_self);\n\t\t>\n\t}",
);

sl.addMethodToExistingTrait(
  "@Object",
  "Object",
  "uncheckedSlotRead",
  ["self", "key"],
  sl.annotateFunction(function (_self, _key) {
    /* Primitive */
    return _self[_key];
  }, ["self", "key"]),
  "{ :self :key |\n\t\t<primitive:\n\t\treturn _self[_key];\n\t\t>\n\t}",
);

sl.addMethodToExistingTrait(
  "@Object",
  "Object",
  "uncheckedSlotReadList",
  ["self", "keyList"],
  sl.annotateFunction(function (_self, _keyList) {
    /* Primitive */
    return _keyList.map(function (key) {
      return _self[key];
    });
  }, ["self", "keyList"]),
  "{ :self :keyList |\n\t\t<primitive:\n\t\treturn _keyList.map(function (key) {\n\t\t\treturn _self[key];\n\t\t});\n\t\t>\n\t}",
);

sl.addMethodToExistingTrait(
  "@Object",
  "Object",
  "uncheckedSlotWrite",
  ["self", "key", "value"],
  sl.annotateFunction(function (_self, _key, _value) {
    /* Primitive */
    _self[_key] = _value;
    /* Statements */
    return null;
  }, ["self", "key", "value"]),
  "{ :self :key :value |\n\t\t<primitive:\n\t\t_self[_key] = _value;\n\t\t>\n\t\tnil\n\t}",
);

sl.addMethodToExistingTrait(
  "@Object",
  "Object",
  "value",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _shouldNotImplement_2(_self, "value");
  }, ["self"]),
  "{ :self |\n\t\tself.shouldNotImplement('value')\n\t}",
);

sl.addMethodToExistingTrait(
  "@Object",
  "Object",
  "warning",
  ["self", "message", "parameters"],
  sl.annotateFunction(function (_self, _message, _parameters) {
    /* Statements */
    _printLine_1(_description_1(_errorValue_3(_self, _message, _parameters)));
    return _self;
  }, ["self", "message", "parameters"]),
  "{ :self :message :parameters |\n\t\tself.errorValue(message, parameters).description.printLine;\n\t\tself\n\t}",
);

sl.addMethodToExistingTrait(
  "@Object",
  "Object",
  "warning",
  ["self", "message"],
  sl.annotateFunction(function (_self, _message) {
    /* Statements */
    return _warning_3(_self, _message, []);
  }, ["self", "message"]),
  "{ :self :message |\n\t\tself.warning(message, [])\n\t}",
);

sl.addMethodToExistingTrait(
  "@Object",
  "Object",
  "yourself",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _self;
  }, ["self"]),
  "{ :self |\n\t\tself\n\t}",
);
