/*  Requires: List String System  */

_declareType_6(
  "Package",
  true,
  "Package",
  ["@Object", "@Equal", "@Compare"],
  [],
  null,
);
_declareMethodList_3(["Package"], "Package", [[
  ["addDependenciesToInPlace"],
  ["self", "aSequence"],
  "eyA6c2VsZiA6YVNlcXVlbmNlIHwKCQlsZXQgcGFja2FnZU5hbWVzID0gc2VsZi5yZXF1aXJlczsKCQlwYWNrYWdlTmFtZXMuaWZOb3RFbXB0eSB7CgkJCWxldCBwYWNrYWdlcyA9IHBhY2thZ2VOYW1lcy5jb2xsZWN0IHsgOmVhY2ggfAoJCQkJc3lzdGVtLnBhY2thZ2UoZWFjaCkKCQkJfTsKCQkJYVNlcXVlbmNlLmFkZEFsbEZpcnN0IShwYWNrYWdlcyk7CgkJCXBhY2thZ2VzLmRvIHsgOmVhY2ggfAoJCQkJZWFjaC5hZGREZXBlbmRlbmNpZXNUbyEoYVNlcXVlbmNlKQoJCQl9CgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _aSequence) {
    /* Statements */
    let _packageNames = _requires_1(_self);
    return _ifNotEmpty_2(
      _packageNames,
      sl.annotateFunction(function () {
        /* Statements */
        let _packages = _collect_2(
          _packageNames,
          sl.annotateFunction(function (_each) {
            /* Statements */
            return _package_2(_system, _each);
          }, ["each"]),
        );
        _addAllFirstInPlace_2(_aSequence, _packages);
        return _do_2(
          _packages,
          sl.annotateFunction(function (_each) {
            /* Statements */
            return _addDependenciesToInPlace_2(_each, _aSequence);
          }, ["each"]),
        );
      }, []),
    );
  }, ["self", "aSequence"]),
], [
  ["categorisedName"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jYXRlZ29yeSArKyAnLScgKysgc2VsZi5uYW1lCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _plusSignPlusSign_2(
      _plusSignPlusSign_2(_category_1(_self), "-"),
      _name_1(_self),
    );
  }, ["self"]),
], [
  ["category"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYuY2F0ZWdvcnk7CgkJPgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.category;
  }, ["self"]),
], [
  ["compare"],
  ["self", "aPackage"],
  "eyA6c2VsZiA6YVBhY2thZ2UgfAoJCWFQYWNrYWdlLnJlcXVpcmVzLmluY2x1ZGVzKHNlbGYubmFtZSkuaWYgewoJCQktMQoJCX0gewoJCQljb21wYXJlT24oc2VsZiwgYVBhY2thZ2UsIG5hbWUvMSkKCQl9Cgl9",
  sl.annotateFunction(function (_self, _aPackage) {
    /* Statements */
    return _if_3(
      _includes_2(_requires_1(_aPackage), _name_1(_self)),
      sl.annotateFunction(function () {
        /* Statements */
        return -1n;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _compareOn_3(_self, _aPackage, _name_1);
      }, []),
    );
  }, ["self", "aPackage"]),
], [
  ["dependencies"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGFuc3dlciA9IFtdOwoJCXNlbGYuYWRkRGVwZW5kZW5jaWVzVG8hKGFuc3dlcik7CgkJYW5zd2VyLmNvcHlXaXRob3V0SWRlbnRpY2FsRWxlbWVudHMKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _answer = [];
    _addDependenciesToInPlace_2(_self, _answer);
    return _copyWithoutIdenticalElements_1(_answer);
  }, ["self"]),
], [
  ["isEqualBy"],
  ["self", "anObject", "aFunction/2"],
  "eyA6c2VsZiA6YW5PYmplY3QgOmFGdW5jdGlvbi8yIHwKCQlzZWxmID09IGFuT2JqZWN0Cgl9",
  sl.annotateFunction(function (_self, _anObject, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _anObject, _aFunction_2",
    ); /* Statements */
    return _equalsSignEqualsSign_2(_self, _anObject);
  }, ["self", "anObject", "aFunction/2"]),
], [
  ["isLoaded"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYuaXNMb2FkZWQ7CgkJPgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.isLoaded;
  }, ["self"]),
], [
  ["load"],
  ["self"],
  "eyA6c2VsZiB8CgkJc3lzdGVtLmxvYWRQYWNrYWdlKHNlbGYpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _loadPackage_2(_system, _self);
  }, ["self"]),
], [
  ["name"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYubmFtZTsKCQk+Cgl9",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.name;
  }, ["self"]),
], [
  ["pseudoSlotNameList"],
  ["self"],
  "eyA6c2VsZiB8CgkJWydjYXRlZ29yeScsICdpc0xvYWRlZCcsICduYW1lJywgJ3JlcXVpcmVzJywgJ3RleHQnLCAndXJsJ10KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return ["category", "isLoaded", "name", "requires", "text", "url"];
  }, ["self"]),
], [
  ["require"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc0xvYWRlZC5pZkZhbHNlIHsKCQkJbGV0IHJlcXVpcmVtZW50cyA9IHNlbGYuZGVwZW5kZW5jaWVzLnJlamVjdChpc0xvYWRlZC8xKS5jb2xsZWN0KG5hbWUvMSk7CgkJCShyZXF1aXJlbWVudHMgKysgW3NlbGYubmFtZV0pLmxvYWRQYWNrYWdlU2VxdWVuY2UKCQl9Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _ifFalse_2(
      _isLoaded_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        let _requirements = _collect_2(
          _reject_2(_dependencies_1(_self), _isLoaded_1),
          _name_1,
        );
        return _loadPackageSequence_1(
          _plusSignPlusSign_2(_requirements, [_name_1(_self)]),
        );
      }, []),
    );
  }, ["self"]),
], [
  ["requires"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYucmVxdWlyZXM7CgkJPgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.requires;
  }, ["self"]),
], [
  ["text"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYudGV4dDsKCQk+Cgl9",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.text;
  }, ["self"]),
], [
  ["url"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYudXJsOwoJCT4KCX0=",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.url;
  }, ["self"]),
]]);
_declareMethodList_3(["Record"], "Package", [[
  ["Package"],
  ["self"],
  "eyA6c2VsZiB8CgkJUGFja2FnZSgKCQkJc2VsZi5hdElmQWJzZW50UHV0ISgnQ2F0ZWdvcnknKSB7CgkJCQlzeXN0ZW0uY2F0ZWdvcnlEaWN0aW9uYXJ5LmNhdGVnb3J5T2YoJ3R5cGUnLCBzZWxmWydOYW1lJ10pCgkJCX0sCgkJCXNlbGZbJ05hbWUnXSwKCQkJc2VsZi5hdElmQWJzZW50KCdSZXF1aXJlcycpIHsKCQkJCVtdCgkJCX0sCgkJCXNlbGYuYXRJZkFic2VudFB1dCEoJ1VybCcpIHsKCQkJCXNlbGYuZGVyaXZlUGFja2FnZVVybAoJCQl9LAoJCQknJwoJCSkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _Package_5(
      _atIfAbsentPutInPlace_3(
        _self,
        "Category",
        sl.annotateFunction(function () {
          /* Statements */
          return _categoryOf_3(
            _categoryDictionary_1(_system),
            "type",
            _at_2(_self, "Name"),
          );
        }, []),
      ),
      _at_2(_self, "Name"),
      _atIfAbsent_3(
        _self,
        "Requires",
        sl.annotateFunction(function () {
          /* Statements */
          return [];
        }, []),
      ),
      _atIfAbsentPutInPlace_3(
        _self,
        "Url",
        sl.annotateFunction(function () {
          /* Statements */
          return _derivePackageUrl_1(_self);
        }, []),
      ),
      "",
    );
  }, ["self"]),
], [
  ["derivePackageUrl"],
  ["self"],
  "eyA6c2VsZiB8CgkJWwoJCQlzZWxmWydDYXRlZ29yeSddLAoJCQknLycsCgkJCXNlbGZbJ05hbWUnXSwKCQkJJy5zbCcKCQldLnN0cmluZ0NhdGVuYXRlCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _stringCatenate_1([
      _at_2(_self, "Category"),
      "/",
      _at_2(_self, "Name"),
      ".sl",
    ]);
  }, ["self"]),
]]);
_declareMethodList_3(["String"], "Package", [[
  ["Package"],
  ["self", "name", "requires", "url", "text"],
  "eyA6c2VsZiA6bmFtZSA6cmVxdWlyZXMgOnVybCA6dGV4dCB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gbmV3IHNsLlBhY2thZ2UoX3NlbGYsIF9uYW1lLCBfcmVxdWlyZXMsIF91cmwsIF90ZXh0KTsKCQk+Cgl9",
  sl.annotateFunction(function (_self, _name, _requires, _url, _text) {
    /* Primitive */
    return new sl.Package(_self, _name, _requires, _url, _text);
  }, ["self", "name", "requires", "url", "text"]),
], [
  ["isQualifiedPackageName"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pbmNsdWRlc1N1YnN0cmluZygnLScpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _includesSubstring_2(_self, "-");
  }, ["self"]),
], [
  ["parsePackageHeader"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGZpZWxkcyA9IHNlbGYuZmlyc3RQbGlDb21tZW50LnNwbGl0T24oJywnKTsKCQlmaWVsZHMuY29sbGVjdENhdGVuYXRlIHsgOmVhY2ggfAoJCQlsZXQgW2tleSwgdmFsdWVdID0gZWFjaC53aXRoQmxhbmtzVHJpbW1lZC5zcGxpdE9uKCc6ICcpOwoJCQlrZXkuY2FzZU9mKFsKCQkJCSdQYWNrYWdlJyAtPiB7CgkJCQkJbGV0IFtjYXRlZ29yeSwgbmFtZV0gPSB2YWx1ZS53aXRoQmxhbmtzVHJpbW1lZC5wYXJzZVF1YWxpZmllZFBhY2thZ2VOYW1lOwoJCQkJCVsnQ2F0ZWdvcnknIC0+IGNhdGVnb3J5LCAnTmFtZScgLT4gbmFtZV0KCQkJCX0sCgkJCQknUmVxdWlyZXMnIC0+IHsKCQkJCQlba2V5IC0+IHZhbHVlLndpdGhCbGFua3NUcmltbWVkLndvcmRzXQoJCQkJfQoJCQldKSB7CgkJCQlzZWxmLmVycm9yKCdwYXJzZVBhY2thZ2VIZWFkZXI6IHVua25vd24gZmllbGQnLCBba2V5XSkKCQkJfQoJCX0uUmVjb3JkCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _fields = _splitOn_2(_firstPliComment_1(_self), ",");
    return _Record_1(
      _collectCatenate_2(
        _fields,
        sl.annotateFunction(function (_each) {
          /* Statements */
          let __SplVar1 = _assertIsOfSize_2(
            _splitOn_2(_withBlanksTrimmed_1(_each), ": "),
            2n,
          );
          let _key = _at_2(__SplVar1, 1n);
          let _value = _at_2(__SplVar1, 2n);
          return _caseOf_3(
            _key,
            [
              _hyphenMinusGreaterThanSign_2(
                "Package",
                sl.annotateFunction(function () {
                  /* Statements */
                  let __SplVar2 = _assertIsOfSize_2(
                    _parseQualifiedPackageName_1(_withBlanksTrimmed_1(_value)),
                    2n,
                  );
                  let _category = _at_2(__SplVar2, 1n);
                  let _name = _at_2(__SplVar2, 2n);
                  return [
                    _hyphenMinusGreaterThanSign_2("Category", _category),
                    _hyphenMinusGreaterThanSign_2("Name", _name),
                  ];
                }, []),
              ),
              _hyphenMinusGreaterThanSign_2(
                "Requires",
                sl.annotateFunction(function () {
                  /* Statements */
                  return [
                    _hyphenMinusGreaterThanSign_2(
                      _key,
                      _words_1(_withBlanksTrimmed_1(_value)),
                    ),
                  ];
                }, []),
              ),
            ],
            sl.annotateFunction(function () {
              /* Statements */
              return _error_3(_self, "parsePackageHeader: unknown field", [
                _key,
              ]);
            }, []),
          );
        }, ["each"]),
      ),
    );
  }, ["self"]),
], [
  ["parseQualifiedPackageName"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IFtjYXRlZ29yeSwgbmFtZV0gPSBzZWxmLnNwbGl0T24oJy0nKTsKCQlbY2F0ZWdvcnksIG5hbWVdCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let __SplVar3 = _assertIsOfSize_2(_splitOn_2(_self, "-"), 2n);
    let _category = _at_2(__SplVar3, 1n);
    let _name = _at_2(__SplVar3, 2n);
    return [_category, _name];
  }, ["self"]),
]]);
_declareMethodList_3(["List"], "Package", [[
  ["loadPackages"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5kbyB7IDplYWNoIHwKCQkJZWFjaC5pc0xvYWRlZC5pZlRydWUgewoJCQkJc2VsZi5lcnJvcignbG9hZFBhY2thZ2VzOiBwYWNrYWdlIGxvYWRlZCcsIFtlYWNoLm5hbWVdKQoJCQl9CgkJfTsKCQlzZWxmLmNvbGxlY3QobmFtZS8xKS5sb2FkUGFja2FnZVNlcXVlbmNlCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    _do_2(
      _self,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _ifTrue_2(
          _isLoaded_1(_each),
          sl.annotateFunction(function () {
            /* Statements */
            return _error_3(_self, "loadPackages: package loaded", [
              _name_1(_each),
            ]);
          }, []),
        );
      }, ["each"]),
    );
    return _loadPackageSequence_1(_collect_2(_self, _name_1));
  }, ["self"]),
]]);
_declareMethodList_3(["System"], "Package", [[
  ["availablePackages"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pbmRleGVkUGFja2FnZXMuZGlmZmVyZW5jZShzZWxmLmxvYWRlZFBhY2thZ2VzKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _difference_2(_indexedPackages_1(_self), _loadedPackages_1(_self));
  }, ["self"]),
], [
  ["includesPackage"],
  ["self", "name"],
  "eyA6c2VsZiA6bmFtZSB8CgkJc2VsZi5wYWNrYWdlRGljdGlvbmFyeS5pbmNsdWRlc0luZGV4KG5hbWUpCgl9",
  sl.annotateFunction(function (_self, _name) {
    /* Statements */
    return _includesIndex_2(_packageDictionary_1(_self), _name);
  }, ["self", "name"]),
], [
  ["indexedPackages"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5wYWNrYWdlRGljdGlvbmFyeS52YWx1ZXMKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _values_1(_packageDictionary_1(_self));
  }, ["self"]),
], [
  ["loadPackage"],
  ["self", "package"],
  "eyA6c2VsZiA6cGFja2FnZSB8CgkJWwoJCQlwYWNrYWdlLmNhdGVnb3Jpc2VkTmFtZQoJCV0ubG9hZExvY2FsUGFja2FnZVNlcXVlbmNlCgl9",
  sl.annotateFunction(function (_self, _package) {
    /* Statements */
    return _loadLocalPackageSequence_1([_categorisedName_1(_package)]);
  }, ["self", "package"]),
], [
  ["loadedPackages"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5wYWNrYWdlRGljdGlvbmFyeS52YWx1ZXMuc2VsZWN0KGlzTG9hZGVkLzEpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _select_2(_values_1(_packageDictionary_1(_self)), _isLoaded_1);
  }, ["self"]),
], [
  ["package"],
  ["self", "name"],
  "eyA6c2VsZiA6bmFtZSB8CgkJbmFtZS5pc1F1YWxpZmllZFBhY2thZ2VOYW1lLmlmIHsKCQkJbGV0IFtjYXRlZ29yeU5hbWUsIHBhY2thZ2VOYW1lXSA9IG5hbWUucGFyc2VRdWFsaWZpZWRQYWNrYWdlTmFtZTsKCQkJbGV0IHBhY2thZ2UgPSBzZWxmLnBhY2thZ2VEaWN0aW9uYXJ5W3BhY2thZ2VOYW1lXTsKCQkJKGNhdGVnb3J5TmFtZSA9IHBhY2thZ2UuY2F0ZWdvcnkgJiB7CgkJCQlzZWxmLmluY2x1ZGVzUGFja2FnZShwYWNrYWdlTmFtZSkKCQkJfSkuaWYgewoJCQkJcGFja2FnZQoJCQl9IHsKCQkJCXNlbGYuZXJyb3IoJ3BhY2thZ2U6IGNhdGVnb3J5IG5hbWUgbWlzbWF0Y2ggb3IgcGFja2FnZSBub3QgcmVnaXN0ZXJlZCcsIFtuYW1lXSkKCQkJfQoJCX0gewoJCQlzZWxmLmluY2x1ZGVzUGFja2FnZShuYW1lKS5pZiB7CgkJCQlzZWxmLnBhY2thZ2VEaWN0aW9uYXJ5W25hbWVdCgkJCX0gewoJCQkJc2VsZi5lcnJvcigncGFja2FnZTogcGFja2FnZSBub3QgcmVnaXN0ZXJlZCcsIFtuYW1lXSkKCQkJfQoJCX0KCX0=",
  sl.annotateFunction(function (_self, _name) {
    /* Statements */
    return _if_3(
      _isQualifiedPackageName_1(_name),
      sl.annotateFunction(function () {
        /* Statements */
        let __SplVar4 = _assertIsOfSize_2(
          _parseQualifiedPackageName_1(_name),
          2n,
        );
        let _categoryName = _at_2(__SplVar4, 1n);
        let _packageName = _at_2(__SplVar4, 2n);
        let _package = _at_2(_packageDictionary_1(_self), _packageName);
        return _if_3(
          _ampersand_2(
            _equalsSign_2(_categoryName, _category_1(_package)),
            sl.annotateFunction(function () {
              /* Statements */
              return _includesPackage_2(_self, _packageName);
            }, []),
          ),
          sl.annotateFunction(function () {
            /* Statements */
            return _package;
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _error_3(
              _self,
              "package: category name mismatch or package not registered",
              [_name],
            );
          }, []),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _includesPackage_2(_self, _name),
          sl.annotateFunction(function () {
            /* Statements */
            return _at_2(_packageDictionary_1(_self), _name);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _error_3(_self, "package: package not registered", [_name]);
          }, []),
        );
      }, []),
    );
  }, ["self", "name"]),
], [
  ["registerPackage"],
  ["self", "package"],
  "eyA6c2VsZiA6cGFja2FnZSB8CgkJc2VsZi5wYWNrYWdlRGljdGlvbmFyeS5pbmNsdWRlc0luZGV4KHBhY2thZ2UubmFtZSkuaWYgewoJCQlzZWxmLmVycm9yKCdyZWdpc3RlclBhY2thZ2U6IHBhY2thZ2UgZXhpc3RzJywgW3BhY2thZ2UubmFtZV0pCgkJfSB7CgkJCXNlbGYucGFja2FnZURpY3Rpb25hcnlbcGFja2FnZS5uYW1lXSA6PSBwYWNrYWdlCgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _package) {
    /* Statements */
    return _if_3(
      _includesIndex_2(_packageDictionary_1(_self), _name_1(_package)),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_3(_self, "registerPackage: package exists", [
          _name_1(_package),
        ]);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _putInPlace_3(
          _packageDictionary_1(_self),
          _name_1(_package),
          _package,
        );
      }, []),
    );
  }, ["self", "package"]),
]]);
