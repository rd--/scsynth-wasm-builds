sl.addType(
  true,
  "System",
  "System",
  ["@Object", "@Cache", "@RandomNumberGenerator"],
  [],
);

sl.copyTraitMethodsToType(
  "@Object",
  "System",
);

sl.copyTraitMethodsToType(
  "@Cache",
  "System",
);

sl.copyTraitMethodsToType(
  "@RandomNumberGenerator",
  "System",
);

sl.addMethodToExistingType(
  "System",
  "System",
  "absoluteTime",
  ["unused"],
  sl.annotateFunction(function (_unused) {
    /* Primitive */
    return Date.now() / 1000.0;
  }, ["unused"]),
  "{ :unused |\n\t\t<primitive:\n\t\treturn Date.now() / 1000.0;\n\t\t>\n\t}",
);

sl.addMethodToExistingType(
  "System",
  "System",
  "absoluteTimeInMilliseconds",
  ["unused"],
  sl.annotateFunction(function (_unused) {
    /* Primitive */
    return Date.now();
  }, ["unused"]),
  "{ :unused |\n\t\t<primitive:\n\t\treturn Date.now();\n\t\t>\n\t}",
);

sl.addMethodToExistingType(
  "System",
  "System",
  "byteOrdering",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isLittleEndian_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return -1n;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return 1n;
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.isLittleEndian.if {\n\t\t\t-1L\n\t\t} {\n\t\t\t1L\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "System",
  "System",
  "cache",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.cache;
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\treturn _self.cache;\n\t\t>\n\t}",
);

sl.addMethodToExistingType(
  "System",
  "System",
  "caches",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.window.caches;
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\treturn _self.window.caches;\n\t\t>\n\t}",
);

sl.addMethodToExistingType(
  "System",
  "System",
  "consoleClear",
  ["unused"],
  sl.annotateFunction(function (_unused) {
    /* Primitive */
    console.clear;
    return null;
  }, ["unused"]),
  "{ :unused |\n\t\t<primitive:\n\t\tconsole.clear;\n\t\treturn null;\n\t\t>\n\t}",
);

sl.addMethodToExistingType(
  "System",
  "System",
  "consoleError",
  ["unused", "message"],
  sl.annotateFunction(function (_unused, _message) {
    /* Primitive */
    console.error(_message);
    return null;
  }, ["unused", "message"]),
  "{ :unused :message |\n\t\t<primitive:\n\t\tconsole.error(_message);\n\t\treturn null;\n\t\t>\n\t}",
);

sl.addMethodToExistingType(
  "System",
  "System",
  "consoleNotification",
  ["unused", "message"],
  sl.annotateFunction(function (_unused, _message) {
    /* Primitive */
    console.log(_message);
    return null;
  }, ["unused", "message"]),
  "{ :unused :message |\n\t\t<primitive:\n\t\tconsole.log(_message);\n\t\treturn null;\n\t\t>\n\t}",
);

sl.addMethodToExistingType(
  "System",
  "System",
  "consoleWarning",
  ["unused", "message"],
  sl.annotateFunction(function (_unused, _message) {
    /* Primitive */
    console.warn(_message);
    return null;
  }, ["unused", "message"]),
  "{ :unused :message |\n\t\t<primitive:\n\t\tconsole.warn(_message);\n\t\treturn null;\n\t\t>\n\t}",
);

sl.addMethodToExistingType(
  "System",
  "System",
  "evaluate",
  ["self", "aString"],
  sl.annotateFunction(function (_self, _aString) {
    /* Statements */
    return _evaluateNotifying_3(
      _self,
      _aString,
      sl.annotateFunction(function (_err) {
        /* Statements */
        return _consoleError_2(_self, _err);
      }, ["err"]),
    );
  }, ["self", "aString"]),
  "{ :self :aString |\n\t\tself.evaluateNotifying(aString) { :err |\n\t\t\tself.consoleError(err)\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "System",
  "System",
  "evaluateNotifying",
  ["self", "aString", "aBlock/1"],
  sl.annotateFunction(function (_self, _aString, _aBlock_1) {
    sl.splArityCheck(
      _aBlock_1,
      1,
      "Block definition: _self, _aString, _aBlock_1",
    ); /* Statements */
    return _ifError_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _evaluateOrSignalError_2(_self, _aString);
      }, []),
      sl.annotateFunction(function (_err) {
        /* Statements */
        return _aBlock_1(_err);
      }, ["err"]),
    );
  }, ["self", "aString", "aBlock/1"]),
  "{ :self :aString :aBlock/1 |\n\t\t{\n\t\t\tself.evaluateOrSignalError(aString)\n\t\t}.ifError { :err |\n\t\t\taBlock(err)\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "System",
  "System",
  "evaluateOrSignalError",
  ["unused", "aString"],
  sl.annotateFunction(function (_unused, _aString) {
    /* Primitive */
    return sl.evaluateForSignalling("*Interactive*", _aString);
  }, ["unused", "aString"]),
  "{ :unused :aString |\n\t\t<primitive:\n\t\treturn sl.evaluateForSignalling('*Interactive*', _aString);\n\t\t>\n\t}",
);

sl.addMethodToExistingType(
  "System",
  "System",
  "floatEpsilon",
  ["unused"],
  sl.annotateFunction(function (_unused) {
    /* Primitive */
    return Number.EPSILON;
  }, ["unused"]),
  "{ :unused |\n\t\t<primitive:\n\t\treturn Number.EPSILON;\n\t\t>\n\t}",
);

sl.addMethodToExistingType(
  "System",
  "System",
  "floatMax",
  ["unused"],
  sl.annotateFunction(function (_unused) {
    /* Primitive */
    return Number.MAX_VALUE;
  }, ["unused"]),
  "{ :unused |\n\t\t<primitive:\n\t\treturn Number.MAX_VALUE;\n\t\t>\n\t}",
);

sl.addMethodToExistingType(
  "System",
  "System",
  "floatMin",
  ["unused"],
  sl.annotateFunction(function (_unused) {
    /* Primitive */
    return Number.MIN_VALUE;
  }, ["unused"]),
  "{ :unused |\n\t\t<primitive:\n\t\treturn Number.MIN_VALUE;\n\t\t>\n\t}",
);

sl.addMethodToExistingType(
  "System",
  "System",
  "homeDirectory",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _ifNil_2(
      _environmentVariable_2(_self, "HOME"),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "homeDirectory: not set");
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.environmentVariable('HOME').ifNil {\n\t\t\tself.error('homeDirectory: not set')\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "System",
  "System",
  "hostNextRandomFloat",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return Math.random();
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\treturn Math.random();\n\t\t>\n\t}",
);

sl.addMethodToExistingType(
  "System",
  "System",
  "isBigEndian",
  ["unused"],
  sl.annotateFunction(function (_unused) {
    /* Statements */
    return _equalsSign_2(_at_2(_unsigned32BitWordList_1(1.0), 1n), 1072693248n);
  }, ["unused"]),
  "{ :unused |\n\t\t1.0.unsigned32BitWordList[1] = 16b3FF00000\n\t}",
);

sl.addMethodToExistingType(
  "System",
  "System",
  "isEqual",
  ["self", "anObject"],
  sl.annotateFunction(function (_self, _anObject) {
    /* Statements */
    return _isIdentical_2(_self, _anObject);
  }, ["self", "anObject"]),
  "{ :self :anObject |\n\t\tisIdentical(self, anObject)\n\t}",
);

sl.addMethodToExistingType(
  "System",
  "System",
  "equalsSign",
  ["self", "anObject"],
  sl.annotateFunction(function (_self, _anObject) {
    /* Statements */
    return _isIdentical_2(_self, _anObject);
  }, ["self", "anObject"]),
  "{ :self :anObject |\n\t\tisIdentical(self, anObject)\n\t}",
);

sl.addMethodToExistingType(
  "System",
  "System",
  "isLittleEndian",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _not_1(_isBigEndian_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tself.isBigEndian.not\n\t}",
);

sl.addMethodToExistingType(
  "System",
  "System",
  "loadFile",
  ["unused", "fileName"],
  sl.annotateFunction(function (_unused, _fileName) {
    /* Primitive */
    evaluateFile(_fileName);
  }, ["unused", "fileName"]),
  "{ :unused :fileName |\n\t\t<primitive:\n\t\tevaluateFile(_fileName);\n\t\t>\n\t}",
);

sl.addMethodToExistingType(
  "System",
  "System",
  "loadUrl",
  ["unused", "url"],
  sl.annotateFunction(function (_unused, _url) {
    /* Primitive */
    evaluateUrl(_url);
  }, ["unused", "url"]),
  "{ :unused :url |\n\t\t<primitive:\n\t\tevaluateUrl(_url);\n\t\t>\n\t}",
);

sl.addMethodToExistingType(
  "System",
  "System",
  "localStorage",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.window.localStorage;
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\treturn _self.window.localStorage;\n\t\t>\n\t}",
);

sl.addMethodToExistingType(
  "System",
  "System",
  "localTimeZoneOffsetInMinutes",
  ["unused"],
  sl.annotateFunction(function (_unused) {
    /* Primitive */
    const aDate = new Date(0);
    return aDate.getTimezoneOffset();
  }, ["unused"]),
  "{ :unused |\n\t\t<primitive:\n\t\tconst aDate = new Date(0);\n\t\treturn aDate.getTimezoneOffset();\n\t\t>\n\t}",
);

sl.addMethodToExistingType(
  "System",
  "System",
  "methodDictionary",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.methodDictionary;
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\treturn _self.methodDictionary;\n\t\t>\n\t}",
);

sl.addMethodToExistingType(
  "System",
  "System",
  "nextRandomFloat",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _next_1(_randomNumberGenerator_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tself.randomNumberGenerator.next\n\t}",
);

sl.addMethodToExistingType(
  "System",
  "System",
  "packageDictionary",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.packageDictionary;
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\treturn _self.packageDictionary;\n\t\t>\n\t}",
);

sl.addMethodToExistingType(
  "System",
  "System",
  "preference",
  ["self", "path", "defaultValue"],
  sl.annotateFunction(function (_self, _path, _defaultValue) {
    /* Statements */
    return _preferencesReadPath_3(_self, _splitOn_2(_path, "/"), _defaultValue);
  }, ["self", "path", "defaultValue"]),
  "{ :self :path :defaultValue |\n\t\tself.preferencesReadPath(path.splitOn('/'), defaultValue)\n\t}",
);

sl.addMethodToExistingType(
  "System",
  "System",
  "preferences",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _cached_3(
      _self,
      "preferences",
      sl.annotateFunction(function () {
        /* Statements */
        return _Record_0();
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.cached('preferences') {\n\t\t\tRecord()\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "System",
  "System",
  "preferencesRead",
  ["self", "key"],
  sl.annotateFunction(function (_self, _key) {
    /* Primitive */
    return sl.preferencesRead(_preferences_1(_self), _key);
  }, ["self", "key"]),
  "{ :self :key |\n\t\t<primitive:\n\t\treturn sl.preferencesRead(_preferences_1(_self), _key);\n\t\t>\n\t}",
);

sl.addMethodToExistingType(
  "System",
  "System",
  "preferencesReadPath",
  ["self", "path", "defaultValue"],
  sl.annotateFunction(function (_self, _path, _defaultValue) {
    /* Statements */
    return _if_3(
      _isEmpty_1(_path),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "System>>preferencesReadPath: empty path");
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _item = _preferencesRead_2(_self, _at_2(_path, 1n));
        let _index = 2n;
        _whileTrue_2(
          sl.annotateFunction(function () {
            /* Statements */
            return _ampersand_2(
              _isNotNil_1(_item),
              sl.annotateFunction(function () {
                /* Statements */
                return _lessThanSignEqualsSign_2(_index, _size_1(_path));
              }, []),
            );
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            _item = _atIfAbsent_3(
              _item,
              _at_2(_path, _index),
              sl.annotateFunction(function () {
                /* Statements */
                return null;
              }, []),
            );
            return _index = _plusSign_2(_index, 1n);
          }, []),
        );
        return _ifNil_2(
          _item,
          sl.annotateFunction(function () {
            /* Statements */
            return _defaultValue;
          }, []),
        );
      }, []),
    );
  }, ["self", "path", "defaultValue"]),
  "{ :self :path :defaultValue |\n\t\tpath.isEmpty.if {\n\t\t\tself.error('System>>preferencesReadPath: empty path')\n\t\t} {\n\t\t\tlet item = self.preferencesRead(path[1]);\n\t\t\tlet index = 2L;\n\t\t\t{\n\t\t\t\titem.isNotNil & {\n\t\t\t\t\tindex <= path.size\n\t\t\t\t}\n\t\t\t}.whileTrue {\n\t\t\t\titem := item.atIfAbsent(path[index]) { nil };\n\t\t\t\tindex := index + 1L\n\t\t\t};\n\t\t\titem.ifNil {\n\t\t\t\tdefaultValue\n\t\t\t}\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "System",
  "System",
  "printLine",
  ["self", "aString"],
  sl.annotateFunction(function (_self, _aString) {
    /* Statements */
    return _consoleNotification_2(_self, _aString);
  }, ["self", "aString"]),
  "{ :self :aString |\n\t\tself.consoleNotification(aString)\n\t}",
);

sl.addMethodToExistingType(
  "System",
  "System",
  "postLine",
  ["self", "aString"],
  sl.annotateFunction(function (_self, _aString) {
    /* Statements */
    return _consoleNotification_2(_self, _aString);
  }, ["self", "aString"]),
  "{ :self :aString |\n\t\tself.consoleNotification(aString)\n\t}",
);

sl.addMethodToExistingType(
  "System",
  "System",
  "pseudoSlotNameList",
  ["unused"],
  sl.annotateFunction(function (_unused) {
    /* Statements */
    return [
      "cache",
      "methodDictionary",
      "traitDictionary",
      "typeDictionary",
      "packageDictionary",
      "window",
      "library",
      "transcript",
    ];
  }, ["unused"]),
  "{ :unused |\n\t\t[\n\t\t\t'cache',\n\t\t\t'methodDictionary',\n\t\t\t'traitDictionary',\n\t\t\t'typeDictionary',\n\t\t\t'packageDictionary',\n\t\t\t'window',\n\t\t\t'library', /* Package */\n\t\t\t'transcript' /* Package */\n\t\t]\n\t}",
);

sl.addMethodToExistingType(
  "System",
  "System",
  "randomByteArray",
  ["unused", "anInteger"],
  sl.annotateFunction(function (_unused, _anInteger) {
    /* Primitive */
    let bytes = new Uint8Array(sl.toFloat(_anInteger));
    crypto.getRandomValues(bytes);
    return bytes;
  }, ["unused", "anInteger"]),
  "{ :unused :anInteger |\n\t\t<primitive:\n\t\tlet bytes = new Uint8Array(sl.toFloat(_anInteger));\n\t\tcrypto.getRandomValues(bytes);\n\t\treturn bytes;\n\t\t>\n\t}",
);

sl.addMethodToExistingType(
  "System",
  "System",
  "randomNumberGenerator",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _cached_3(
      _self,
      "randomNumberGenerator",
      sl.annotateFunction(function () {
        /* Statements */
        return _Sfc32_1(_absoluteTime_1(_self));
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.cached('randomNumberGenerator') {\n\t\t\tSfc32(self.absoluteTime)\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "System",
  "System",
  "seedRandom",
  ["self", "seed"],
  sl.annotateFunction(function (_self, _seed) {
    /* Statements */
    return _initializeInPlace_2(_randomNumberGenerator_1(_self), _seed);
  }, ["self", "seed"]),
  "{ :self :seed |\n\t\tself.randomNumberGenerator.initialize!(seed)\n\t}",
);

sl.addMethodToExistingType(
  "System",
  "System",
  "sessionStorage",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _sessionStorage_1(_window_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tself.window.sessionStorage\n\t}",
);

sl.addMethodToExistingType(
  "System",
  "System",
  "sessionTime",
  ["unused"],
  sl.annotateFunction(function (_unused) {
    /* Primitive */
    return performance.now() / 1000.0;
  }, ["unused"]),
  "{ :unused |\n\t\t<primitive:\n\t\treturn performance.now() / 1000.0;\n\t\t>\n\t}",
);

sl.addMethodToExistingType(
  "System",
  "System",
  "sessionTimeInMilliseconds",
  ["unused"],
  sl.annotateFunction(function (_unused) {
    /* Primitive */
    return performance.now();
  }, ["unused"]),
  "{ :unused |\n\t\t<primitive:\n\t\treturn performance.now();\n\t\t>\n\t}",
);

sl.addMethodToExistingType(
  "System",
  "System",
  "smallIntegerMax",
  ["unused"],
  sl.annotateFunction(function (_unused) {
    /* Primitive */
    return Number.MAX_SAFE_INTEGER;
  }, ["unused"]),
  "{ :unused |\n\t\t<primitive:\n\t\treturn Number.MAX_SAFE_INTEGER;\n\t\t>\n\t}",
);

sl.addMethodToExistingType(
  "System",
  "System",
  "smallIntegerMin",
  ["unused"],
  sl.annotateFunction(function (_unused) {
    /* Primitive */
    return Number.MIN_SAFE_INTEGER;
  }, ["unused"]),
  "{ :unused |\n\t\t<primitive:\n\t\treturn Number.MIN_SAFE_INTEGER;\n\t\t>\n\t}",
);

sl.addMethodToExistingType(
  "System",
  "System",
  "splDirectory",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _ifNil_2(
      _environmentVariable_2(_self, "SPL_DIR"),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "splDirectory: not set");
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.environmentVariable('SPL_DIR').ifNil {\n\t\t\tself.error('splDirectory: not set')\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "System",
  "System",
  "splFileName",
  ["self", "aString"],
  sl.annotateFunction(function (_self, _aString) {
    /* Statements */
    return _format_2("%/%", [_splDirectory_1(_self), _aString]);
  }, ["self", "aString"]),
  "{ :self :aString |\n\t\t'%/%'.format(\n\t\t\t[\n\t\t\t\tself.splDirectory,\n\t\t\t\taString\n\t\t\t]\n\t\t)\n\t}",
);

sl.addMethodToExistingType(
  "System",
  "System",
  "splOperatorCharacters",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _cached_3(
      _self,
      "splOperatorCharacters",
      sl.annotateFunction(function () {
        /* Statements */
        return _characters_1("&*^@$=!>-<#%+?\\/~|");
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.cached('splOperatorCharacters') {\n\t\t\t'&*^@$=!>-<#%+?\\\\/~|'.characters\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "System",
  "System",
  "splOperatorNameTable",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _table = _splPunctuationCharacterNameTable_1(_self);
    return _cached_3(
      _self,
      "splOperatorNameTable",
      sl.annotateFunction(function () {
        /* Statements */
        return _Record_1(
          _collect_2(
            _plusSignPlusSign_1(
              _collect_2([
                "& * ^ @ $ = ! > - < # % + ? \\ / ~ |",
                "&& @* @> == !^ !> !+ !~ >= >> >~ -> - <= <! <- << <~ ++ \\\\ // != !== ||",
                ">>> <=> +++",
              ], _words_1),
            ),
            sl.annotateFunction(function (_each) {
              /* Statements */
              return _hyphenMinusGreaterThanSign_2(
                _each,
                _splOperatorTokenName_2(_each, _table),
              );
            }, ["each"]),
          ),
        );
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tlet table = self.splPunctuationCharacterNameTable;\n\t\tself.cached('splOperatorNameTable') {\n\t\t\t[\n\t\t\t\t'& * ^ @ $ = ! > - < # % + ? \\\\ / ~ |'\n\t\t\t\t'&& @* @> == !^ !> !+ !~ >= >> >~ -> - <= <! <- << <~ ++ \\\\\\\\ // != !== ||'\n\t\t\t\t'>>> <=> +++'\n\t\t\t].collect(words/1).++.collect { :each |\n\t\t\t\teach -> each.splOperatorTokenName(table)\n\t\t\t}.Record\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "System",
  "System",
  "splOperatorSymbolTable",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _cached_3(
      _self,
      "splOperatorSymbolTable",
      sl.annotateFunction(function () {
        /* Statements */
        return _Record_1([
          ["divide", "/"],
          ["equal", "="],
          ["greater", ">"],
          ["greaterEqual", ">="],
          ["identical", "=="],
          ["less", "<"],
          ["lessEqual", "<="],
          ["mod", "%"],
          ["negate", "-"],
          ["nonidentical", "!="],
          ["plus", "+"],
          ["power", "^"],
          ["quotient", "//"],
          ["remainder", "\\\\"],
          ["similar", "~"],
          ["subtract", "-"],
          ["times", "*"],
          ["unequal", "!="],
        ]);
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.cached('splOperatorSymbolTable') {\n\t\t\t(\n\t\t\t\tdivide: '/',\n\t\t\t\tequal: '=',\n\t\t\t\tgreater: '>',\n\t\t\t\tgreaterEqual: '>=',\n\t\t\t\tidentical: '==',\n\t\t\t\tless: '<',\n\t\t\t\tlessEqual: '<=',\n\t\t\t\tmod: '%',\n\t\t\t\tnegate: '-',\n\t\t\t\tnonidentical: '!=',\n\t\t\t\tplus: '+',\n\t\t\t\tpower: '^',\n\t\t\t\tquotient: '//',\n\t\t\t\tremainder: '\\\\\\\\',\n\t\t\t\tsimilar: '~',\n\t\t\t\tsubtract: '-',\n\t\t\t\ttimes: '*',\n\t\t\t\tunequal: '!='\n\t\t\t)\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "System",
  "System",
  "splPunctuationCharacterNameTable",
  ["unused"],
  sl.annotateFunction(function (_unused) {
    /* Primitive */
    return sl.splPunctuationCharacterNameTable;
  }, ["unused"]),
  "{ :unused |\n\t\t<primitive:\n\t\treturn sl.splPunctuationCharacterNameTable;\n\t\t>\n\t}",
);

sl.addMethodToExistingType(
  "System",
  "System",
  "splPunctuationCharacters",
  ["unused"],
  sl.annotateFunction(function (_unused) {
    /* Primitive */
    return sl.splPunctuationCharacters.split("");
  }, ["unused"]),
  "{ :unused |\n\t\t<primitive:\n\t\treturn sl.splPunctuationCharacters.split('');\n\t\t>\n\t}",
);

sl.addMethodToExistingType(
  "System",
  "System",
  "splUrl",
  ["self", "aString"],
  sl.annotateFunction(function (_self, _aString) {
    /* Statements */
    return _Url_1(
      _plusSignPlusSign_2("https://rohandrape.net/sw/spl/", _aString),
    );
  }, ["self", "aString"]),
  "{ :self :aString |\n\t\tUrl('https://rohandrape.net/sw/spl/' ++ aString)\n\t}",
);

sl.addMethodToExistingType(
  "System",
  "System",
  "timing",
  ["self", "aBlock/0"],
  sl.annotateFunction(function (_self, _aBlock_0) {
    sl.splArityCheck(
      _aBlock_0,
      0,
      "Block definition: _self, _aBlock_0",
    ); /* Statements */
    let _beginTime = _sessionTime_1(_self);
    let _answer = _aBlock_0();
    let _endTime = _sessionTime_1(_self);
    return [_hyphenMinus_2(_endTime, _beginTime), _answer];
  }, ["self", "aBlock/0"]),
  "{ :self :aBlock/0 |\n\t\tlet beginTime = self.sessionTime;\n\t\tlet answer = aBlock();\n\t\tlet endTime = self.sessionTime;\n\t\t[endTime - beginTime, answer]\n\t}",
);

sl.addMethodToExistingType(
  "System",
  "System",
  "traitDictionary",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.traitDictionary;
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\treturn _self.traitDictionary;\n\t\t>\n\t}",
);

sl.addMethodToExistingType(
  "System",
  "System",
  "typeDictionary",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.typeDictionary;
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\treturn _self.typeDictionary;\n\t\t>\n\t}",
);

sl.addMethodToExistingType(
  "System",
  "System",
  "uniqueIdentifier",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _answer = _cached_3(
      _self,
      "uniqueIdentifier",
      sl.annotateFunction(function () {
        /* Statements */
        return 1n;
      }, []),
    );
    _putInPlace_3(
      _cache_1(_self),
      "uniqueIdentifier",
      _plusSign_2(_answer, 1n),
    );
    return _answer;
  }, ["self"]),
  "{ :self |\n\t\tlet answer = self.cached('uniqueIdentifier') {\n\t\t\t1L\n\t\t};\n\t\tself.cache['uniqueIdentifier'] := answer + 1L;\n\t\tanswer\n\t}",
);

sl.addMethodToExistingType(
  "System",
  "System",
  "uniqueIdentifier",
  ["self", "anInteger"],
  sl.annotateFunction(function (_self, _anInteger) {
    /* Statements */
    return _putInPlace_3(_cache_1(_self), "uniqueIdentifier", _anInteger);
  }, ["self", "anInteger"]),
  "{ :self :anInteger |\n\t\tself.cache['uniqueIdentifier'] := anInteger\n\t}",
);

sl.addMethodToExistingType(
  "System",
  "System",
  "window",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.window;
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\treturn _self.window;\n\t\t>\n\t}",
);

sl.addMethodToExistingType(
  "System",
  "System",
  "workspaceVariableAssignmentInPlace",
  ["self", "aString", "anObject"],
  sl.annotateFunction(function (_self, _aString, _anObject) {
    /* Statements */
    _putInPlace_3(_workspaceVariableDictionary_1(_self), _aString, _anObject);
    return null;
  }, ["self", "aString", "anObject"]),
  "{ :self :aString :anObject |\n\t\tself.workspaceVariableDictionary.put!(aString, anObject);\n\t\tnil\n\t}",
);

sl.addMethodToExistingType(
  "System",
  "System",
  "workspaceVariableDictionary",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _cached_3(
      _self,
      "workspaceVariableDicionary",
      sl.annotateFunction(function () {
        /* Statements */
        return _Record_0();
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.cached('workspaceVariableDicionary') {\n\t\t\tRecord()\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "System",
  "System",
  "workspaceVariableReference",
  ["self", "aString"],
  sl.annotateFunction(function (_self, _aString) {
    /* Statements */
    return _at_2(_workspaceVariableDictionary_1(_self), _aString);
  }, ["self", "aString"]),
  "{ :self :aString |\n\t\tself.workspaceVariableDictionary.at(aString)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Block",
  "System",
  "once",
  ["self/0"],
  sl.annotateFunction(function (_self_0) {
    sl.splArityCheck(_self_0, 0, "Block definition: _self_0"); /* Statements */
    let _cache = _cached_3(
      _system,
      "onceCache",
      sl.annotateFunction(function () {
        /* Statements */
        return _WeakMap_0();
      }, []),
    );
    return _atIfAbsentPutInPlace_3(
      _cache,
      _self_0,
      sl.annotateFunction(function () {
        /* Statements */
        return _self_0();
      }, []),
    );
  }, ["self/0"]),
  "{ :self/0 |\n\t\tlet cache = system.cached('onceCache') {\n\t\t\tWeakMap()\n\t\t};\n\t\tcache.atIfAbsentPut!(self/0) {\n\t\t\tself()\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Block",
  "System",
  "once",
  ["self/0", "where", "key"],
  sl.annotateFunction(function (_self_0, _where, _key) {
    sl.splArityCheck(
      _self_0,
      0,
      "Block definition: _self_0, _where, _key",
    ); /* Statements */
    return _cached_3(_where, _key, _self_0);
  }, ["self/0", "where", "key"]),
  "{ :self/0 :where :key |\n\t\twhere.cached(key, self/0)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Block",
  "System",
  "repeatedTiming",
  ["self/0", "interval"],
  sl.annotateFunction(function (_self_0, _interval) {
    sl.splArityCheck(
      _self_0,
      0,
      "Block definition: _self_0, _interval",
    ); /* Statements */
    let _timeList = [];
    let _currentTime = _sessionTime_1(_system);
    let _endTime = _plusSign_2(_currentTime, _interval);
    let _answer = _self_0();
    _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        let _previousTime = _currentTime;
        _currentTime = _sessionTime_1(_system);
        _addInPlace_2(_timeList, _hyphenMinus_2(_currentTime, _previousTime));
        return _lessThanSign_2(_currentTime, _endTime);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _self_0();
      }, []),
    );
    return [_trimmedMean_2(_timeList, [0.25, 0.25]), _answer];
  }, ["self/0", "interval"]),
  "{ :self/0 :interval |\n\t\tlet timeList = [];\n\t\tlet currentTime = system.sessionTime;\n\t\tlet endTime = currentTime + interval;\n\t\tlet answer = self();\n\t\t{\n\t\t\tlet previousTime = currentTime;\n\t\t\tcurrentTime := system.sessionTime;\n\t\t\ttimeList.add!(currentTime - previousTime);\n\t\t\tcurrentTime < endTime\n\t\t}.whileTrue {\n\t\t\tself()\n\t\t};\n\t\t[\n\t\t\ttimeList.trimmedMean([0.25 0.25]),\n\t\t\tanswer\n\t\t]\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Block",
  "System",
  "timing",
  ["self/0"],
  sl.annotateFunction(function (_self_0) {
    sl.splArityCheck(_self_0, 0, "Block definition: _self_0"); /* Statements */
    return _timing_2(_system, _self_0);
  }, ["self/0"]),
  "{ :self/0 |\n\t\tsystem.timing(self/0)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "System",
  "seedRandom",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _seedRandom_2(_system, _self);
  }, ["self"]),
  "{ :self |\n\t\tsystem.seedRandom(self)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "System",
  "seedRandom",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _seedRandom_2(_system, _self);
  }, ["self"]),
  "{ :self |\n\t\tsystem.seedRandom(self)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "String",
  "System",
  "seedRandom",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _seedRandom_2(_system, _self);
  }, ["self"]),
  "{ :self |\n\t\tsystem.seedRandom(self)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "String",
  "System",
  "isSplOperatorCharacter",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return sl.isSplOperatorCharacter(_self);
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\treturn sl.isSplOperatorCharacter(_self);\n\t\t>\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "String",
  "System",
  "isSplOperatorToken",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return sl.isSplOperatorToken(_self);
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\treturn sl.isSplOperatorToken(_self);\n\t\t>\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "String",
  "System",
  "isSplPunctuationCharacter",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return sl.isSplPunctuationCharacter(_self);
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\treturn sl.isSplPunctuationCharacter(_self);\n\t\t>\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "String",
  "System",
  "isSplPunctuationToken",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return sl.isSplPunctuationToken(_self);
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\treturn sl.isSplPunctuationToken(_self);\n\t\t>\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "String",
  "System",
  "isSplSyntaxCharacter",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return sl.isSplSyntaxCharacter(_self);
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\treturn sl.isSplSyntaxCharacter(_self);\n\t\t>\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "String",
  "System",
  "isSplSyntaxToken",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return sl.isSplSyntaxToken(_self);
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\treturn sl.isSplSyntaxToken(_self);\n\t\t>\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "String",
  "System",
  "splCondenseProgramText",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _deleteAfter = _RegularExpression_2("([\\[\\(])\\s+", "g");
    let _deleteBefore = _RegularExpression_2("\\s+([\\]\\)\\.])", "g");
    let _a = _normalizeWhitespace_1(_self);
    let _b = _replaceAllWith_3(_deleteAfter, _a, "$1");
    let _c = _replaceAllWith_3(_deleteBefore, _b, "$1");
    return _c;
  }, ["self"]),
  "{ :self |\n\t\tlet deleteAfter = RegularExpression(\n\t\t\t'([\\\\[\\\\(])\\\\s+',\n\t\t\t'g'\n\t\t);\n\t\tlet deleteBefore = RegularExpression(\n\t\t\t'\\\\s+([\\\\]\\\\)\\\\.])',\n\t\t\t'g'\n\t\t);\n\t\tlet a = self.normalizeWhitespace;\n\t\tlet b = deleteAfter.replaceAllWith(a, '$1');\n\t\tlet c = deleteBefore.replaceAllWith(b, '$1');\n\t\tc\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "String",
  "System",
  "splOperatorNameToken",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _keyAtValueIfAbsent_3(
      _splOperatorNameTable_1(_system),
      _self,
      sl.annotateFunction(function () {
        /* Statements */
        return null;
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tsystem\n\t\t.splOperatorNameTable\n\t\t.keyAtValueIfAbsent(self) {\n\t\t\tnil\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "String",
  "System",
  "splOperatorSymbolToken",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _atIfAbsent_3(
      _splOperatorSymbolTable_1(_system),
      _self,
      sl.annotateFunction(function () {
        /* Statements */
        return null;
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tsystem\n\t\t.splOperatorSymbolTable\n\t\t.atIfAbsent(self) {\n\t\t\tnil\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "String",
  "System",
  "splOperatorTokenName",
  ["self", "table"],
  sl.annotateFunction(function (_self, _table) {
    /* Statements */
    return _if_3(
      _isSplOperatorToken_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _splPunctuationTokenName_2(_self, _table);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "splOperatorTokenName: not operator token");
      }, []),
    );
  }, ["self", "table"]),
  "{ :self :table |\n\t\tself.isSplOperatorToken.if {\n\t\t\tself.splPunctuationTokenName(table)\n\t\t} {\n\t\t\tself.error('splOperatorTokenName: not operator token')\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "String",
  "System",
  "splOperatorTokenName",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _splOperatorTokenName_2(
      _self,
      _splPunctuationCharacterNameTable_1(_system),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.splOperatorTokenName(\n\t\t\tsystem.splPunctuationCharacterNameTable\n\t\t)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "String",
  "System",
  "splParseExpression",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _tree = _splParseTree_1(_self);
    let _f_1 = sl.annotateFunction(function (_e) {
      /* Statements */
      let _o = _first_1(_e);
      let _p = _allButFirst_1(_e);
      return _caseOf_3(
        _o,
        [
          _hyphenMinusGreaterThanSign_2(
            "Apply",
            sl.annotateFunction(function () {
              /* Statements */
              return _SymbolicExpression_2(
                _f_1(_at_2(_p, 1n)),
                _collect_2(_allButFirst_1(_p), _f_1),
              );
            }, []),
          ),
          _hyphenMinusGreaterThanSign_2(
            "Arguments",
            sl.annotateFunction(function () {
              /* Statements */
              return _SymbolicExpression_2("𝓐", _collect_2(_p, _f_1));
            }, []),
          ),
          _hyphenMinusGreaterThanSign_2(
            "Assignment",
            sl.annotateFunction(function () {
              /* Statements */
              return _SymbolicExpression_2("←", _collect_2(_p, _f_1));
            }, []),
          ),
          _hyphenMinusGreaterThanSign_2(
            "Block",
            sl.annotateFunction(function () {
              /* Statements */
              return _SymbolicExpression_2("𝜆", _collect_2(_p, _f_1));
            }, []),
          ),
          _hyphenMinusGreaterThanSign_2(
            "Identifier",
            sl.annotateFunction(function () {
              /* Statements */
              return _Symbol_1(_at_2(_p, 1n));
            }, []),
          ),
          _hyphenMinusGreaterThanSign_2(
            "Integer",
            sl.annotateFunction(function () {
              /* Statements */
              return _parseInteger_1(_allButLast_1(_at_2(_p, 1n)));
            }, []),
          ),
          _hyphenMinusGreaterThanSign_2(
            "Let",
            sl.annotateFunction(function () {
              /* Statements */
              return _SymbolicExpression_2("≔", _collect_2(_p, _f_1));
            }, []),
          ),
          _hyphenMinusGreaterThanSign_2(
            "List",
            sl.annotateFunction(function () {
              /* Statements */
              return _SymbolicExpression_2("𝓛", _collect_2(_p, _f_1));
            }, []),
          ),
          _hyphenMinusGreaterThanSign_2(
            "Operator",
            sl.annotateFunction(function () {
              /* Statements */
              return _Symbol_1(_at_2(_p, 1n));
            }, []),
          ),
          _hyphenMinusGreaterThanSign_2(
            "Program",
            sl.annotateFunction(function () {
              /* Statements */
              return _SymbolicExpression_2("𝒫", _collect_2(_p, _f_1));
            }, []),
          ),
          _hyphenMinusGreaterThanSign_2(
            "ReservedIdentifier",
            sl.annotateFunction(function () {
              /* Statements */
              return _caseOf_2(_at_2(_p, 1n), [
                _hyphenMinusGreaterThanSign_2(
                  "false",
                  sl.annotateFunction(function () {
                    /* Statements */
                    return false;
                  }, []),
                ),
                _hyphenMinusGreaterThanSign_2(
                  "nil",
                  sl.annotateFunction(function () {
                    /* Statements */
                    return null;
                  }, []),
                ),
                _hyphenMinusGreaterThanSign_2(
                  "true",
                  sl.annotateFunction(function () {
                    /* Statements */
                    return true;
                  }, []),
                ),
              ]);
            }, []),
          ),
          _hyphenMinusGreaterThanSign_2(
            "Float",
            sl.annotateFunction(function () {
              /* Statements */
              return _parseNumber_1(_at_2(_p, 1n));
            }, []),
          ),
          _hyphenMinusGreaterThanSign_2(
            "SmallInteger",
            sl.annotateFunction(function () {
              /* Statements */
              return _parseSmallInteger_2(_at_2(_p, 1n), 10n);
            }, []),
          ),
          _hyphenMinusGreaterThanSign_2(
            "Statements",
            sl.annotateFunction(function () {
              /* Statements */
              return _collect_2(_p, _f_1);
            }, []),
          ),
        ],
        sl.annotateFunction(function () {
          /* Statements */
          return _error_3(_self, "String>>splParseExpression", [_o]);
        }, []),
      );
    }, ["e"]);
    sl.splArityCheck(_f_1, 1, "Initializer: _f_1");
    return _f_1(_tree);
  }, ["self"]),
  "{ :self |\n\t\tlet tree = self.splParseTree;\n\t\tlet f = { :e |\n\t\t\tlet o = e.first;\n\t\t\tlet p = e.allButFirst;\n\t\t\to.caseOf(\n\t\t\t\t[\n\t\t\t\t\t'Apply' -> {\n\t\t\t\t\t\tSymbolicExpression(f(p[1]), p.allButFirst.collect(f/1))\n\t\t\t\t\t},\n\t\t\t\t\t'Arguments' -> {\n\t\t\t\t\t\tSymbolicExpression('𝓐', p.collect(f/1))\n\t\t\t\t\t},\n\t\t\t\t\t'Assignment' -> {\n\t\t\t\t\t\tSymbolicExpression('←', p.collect(f/1))\n\t\t\t\t\t},\n\t\t\t\t\t'Block' -> {\n\t\t\t\t\t\tSymbolicExpression('𝜆', p.collect(f/1))\n\t\t\t\t\t},\n\t\t\t\t\t'Identifier' -> {\n\t\t\t\t\t\tSymbol(p[1])\n\t\t\t\t\t},\n\t\t\t\t\t'Integer' -> {\n\t\t\t\t\t\tp[1].allButLast.parseInteger\n\t\t\t\t\t},\n\t\t\t\t\t'Let' -> {\n\t\t\t\t\t\tSymbolicExpression('≔', p.collect(f/1))\n\t\t\t\t\t},\n\t\t\t\t\t'List' -> {\n\t\t\t\t\t\tSymbolicExpression('𝓛', p.collect(f/1))\n\t\t\t\t\t},\n\t\t\t\t\t'Operator' -> {\n\t\t\t\t\t\tSymbol(p[1])\n\t\t\t\t\t},\n\t\t\t\t\t'Program' -> {\n\t\t\t\t\t\tSymbolicExpression('𝒫', p.collect(f/1))\n\t\t\t\t\t},\n\t\t\t\t\t'ReservedIdentifier' -> {\n\t\t\t\t\t\tp[1].caseOf(\n\t\t\t\t\t\t\t[\n\t\t\t\t\t\t\t\t'false' -> { false },\n\t\t\t\t\t\t\t\t'nil' -> { nil },\n\t\t\t\t\t\t\t\t'true' -> { true }\n\t\t\t\t\t\t\t]\n\t\t\t\t\t\t)\n\t\t\t\t\t},\n\t\t\t\t\t'Float' -> {\n\t\t\t\t\t\tp[1].parseNumber\n\t\t\t\t\t},\n\t\t\t\t\t'SmallInteger' -> {\n\t\t\t\t\t\tp[1].parseSmallInteger(10)\n\t\t\t\t\t},\n\t\t\t\t\t'Statements' -> {\n\t\t\t\t\t\tp.collect(f/1)\n\t\t\t\t\t}\n\t\t\t\t]\n\t\t\t) {\n\t\t\t\tself.error('String>>splParseExpression', [o])\n\t\t\t}\n\t\t};\n\t\tf(tree)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "String",
  "System",
  "splParseTree",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return sl.rewriteSlToAst(_self);
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\treturn sl.rewriteSlToAst(_self);\n\t\t>\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "String",
  "System",
  "splPunctuationTokenName",
  ["self", "table"],
  sl.annotateFunction(function (_self, _table) {
    /* Statements */
    return _stringCatenate_1(
      _camelCase_1(
        _collect_2(
          _characters_1(_self),
          sl.annotateFunction(function (_letter) {
            /* Statements */
            return _at_2(_table, _letter);
          }, ["letter"]),
        ),
      ),
    );
  }, ["self", "table"]),
  "{ :self :table |\n\t\tself.characters.collect { :letter |\n\t\t\ttable[letter]\n\t\t}.camelCase.stringCatenate\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "String",
  "System",
  "splPunctuationTokenName",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _splPunctuationTokenName_2(
      _self,
      _splPunctuationCharacterNameTable_1(_system),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.splPunctuationTokenName(\n\t\t\tsystem.splPunctuationCharacterNameTable\n\t\t)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "String",
  "System",
  "splSimplify",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return sl.rewriteSlToCore(_self);
  }, ["self"]),
  "{ :self |\n\t\t<primitive:\n\t\treturn sl.rewriteSlToCore(_self);\n\t\t>\n\t}",
);
