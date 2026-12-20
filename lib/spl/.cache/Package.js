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
  function (_self, _aSequence) {
    let _packageNames = _requires_1(_self);
    return _ifNotEmpty_2(_packageNames, function () {
      let _packages = _collect_2(_packageNames, function (_each) {
        return _package_2(_system, _each);
      });
      _addAllFirstInPlace_2(_aSequence, _packages);
      return _do_2(_packages, function (_each) {
        return _addDependenciesToInPlace_2(_each, _aSequence);
      });
    });
  },
], [
  ["categorisedName"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jYXRlZ29yeSArKyAnLScgKysgc2VsZi5uYW1lCgl9",
  function (_self) {
    return _plusSignPlusSign_2(
      _plusSignPlusSign_2(_category_1(_self), "-"),
      _name_1(_self),
    );
  },
], [
  ["category"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToJLyogKFBhY2thZ2UpIC0+IFN0cmluZyAqLwoJCWNvbnN0IHAxID0gX3NlbGY7CgkJcmV0dXJuIHAxLmNhdGVnb3J5OwoJCT4KCX0=",
  function (_self) {
    const p1 = _self;
    return p1.category;
  },
], [
  ["compare"],
  ["self", "aPackage"],
  "eyA6c2VsZiA6YVBhY2thZ2UgfAoJCWFQYWNrYWdlLnJlcXVpcmVzLmluY2x1ZGVzKHNlbGYubmFtZSkuaWYgewoJCQktMQoJCX0gewoJCQljb21wYXJlT24oc2VsZiwgYVBhY2thZ2UsIG5hbWUvMSkKCQl9Cgl9",
  function (_self, _aPackage) {
    return _if_3(
      _includes_2(_requires_1(_aPackage), _name_1(_self)),
      function () {
        return -1n;
      },
      function () {
        return _compareOn_3(_self, _aPackage, _name_1);
      },
    );
  },
], [
  ["dependencies"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGFuc3dlciA9IFtdOwoJCXNlbGYuYWRkRGVwZW5kZW5jaWVzVG8hKGFuc3dlcik7CgkJYW5zd2VyLmNvcHlXaXRob3V0SWRlbnRpY2FsRWxlbWVudHMKCX0=",
  function (_self) {
    let _answer = [];
    _addDependenciesToInPlace_2(_self, _answer);
    return _copyWithoutIdenticalElements_1(_answer);
  },
], [
  ["isEqualBy"],
  ["self", "anObject", "aFunction/2"],
  "eyA6c2VsZiA6YW5PYmplY3QgOmFGdW5jdGlvbi8yIHwKCQlzZWxmID09IGFuT2JqZWN0Cgl9",
  function (_self, _anObject, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _anObject, _aFunction_2",
    );

    return _equalsSignEqualsSign_2(_self, _anObject);
  },
], [
  ["isLoaded"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToJLyogKFBhY2thZ2UpIC0+IEJvb2xlYW4gKi8KCQljb25zdCBwMSA9IF9zZWxmOwoJCXJldHVybiBwMS5pc0xvYWRlZDsKCQk+Cgl9",
  function (_self) {
    const p1 = _self;
    return p1.isLoaded;
  },
], [
  ["load"],
  ["self"],
  "eyA6c2VsZiB8CgkJc3lzdGVtLmxvYWRQYWNrYWdlKHNlbGYpCgl9",
  function (_self) {
    return _loadPackage_2(_system, _self);
  },
], [
  ["name"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToJLyogKFBhY2thZ2UpIC0+IFN0cmluZyAqLwoJCWNvbnN0IHAxID0gX3NlbGY7CgkJcmV0dXJuIHAxLm5hbWU7CgkJPgoJfQ==",
  function (_self) {
    const p1 = _self;
    return p1.name;
  },
], [
  ["pseudoSlotNameList"],
  ["self"],
  "eyA6c2VsZiB8CgkJWydjYXRlZ29yeScsICdpc0xvYWRlZCcsICduYW1lJywgJ3JlcXVpcmVzJywgJ3RleHQnLCAndXJsJ10KCX0=",
  function (_self) {
    return ["category", "isLoaded", "name", "requires", "text", "url"];
  },
], [
  ["require"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc0xvYWRlZC5pZkZhbHNlIHsKCQkJbGV0IHJlcXVpcmVtZW50cyA9IHNlbGYuZGVwZW5kZW5jaWVzLnJlamVjdChpc0xvYWRlZC8xKS5jb2xsZWN0KG5hbWUvMSk7CgkJCShyZXF1aXJlbWVudHMgKysgW3NlbGYubmFtZV0pLmxvYWRQYWNrYWdlU2VxdWVuY2UKCQl9Cgl9",
  function (_self) {
    return _ifFalse_2(_isLoaded_1(_self), function () {
      let _requirements = _collect_2(
        _reject_2(_dependencies_1(_self), _isLoaded_1),
        _name_1,
      );
      return _loadPackageSequence_1(
        _plusSignPlusSign_2(_requirements, [_name_1(_self)]),
      );
    });
  },
], [
  ["requires"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToJLyogKFBhY2thZ2UpIC0+IFN0cmluZ1tdICovCgkJY29uc3QgcDEgPSBfc2VsZjsKCQlyZXR1cm4gcDEucmVxdWlyZXM7CgkJPgoJfQ==",
  function (_self) {
    const p1 = _self;
    return p1.requires;
  },
], [
  ["text"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToJLyogKFBhY2thZ2UpIC0+IFN0cmluZyAqLwoJCWNvbnN0IHAxID0gX3NlbGY7CgkJcmV0dXJuIHAxLnRleHQ7CgkJPgoJfQ==",
  function (_self) {
    const p1 = _self;
    return p1.text;
  },
], [
  ["url"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToJLyogKFBhY2thZ2UpIC0+IFN0cmluZyAqLwoJCWNvbnN0IHAxID0gX3NlbGY7CgkJcmV0dXJuIHAxLnVybDsKCQk+Cgl9",
  function (_self) {
    const p1 = _self;
    return p1.url;
  },
]]);
_declareMethodList_3(["Record"], "Package", [[
  ["Package"],
  ["self"],
  "eyA6c2VsZiB8CgkJUGFja2FnZSgKCQkJc2VsZi5hdElmQWJzZW50UHV0ISgnQ2F0ZWdvcnknKSB7CgkJCQlzeXN0ZW0uY2F0ZWdvcnlEaWN0aW9uYXJ5LmNhdGVnb3J5T2YoJ3R5cGUnLCBzZWxmWydOYW1lJ10pCgkJCX0sCgkJCXNlbGZbJ05hbWUnXSwKCQkJc2VsZi5hdElmQWJzZW50KCdSZXF1aXJlcycpIHsKCQkJCVtdCgkJCX0sCgkJCXNlbGYuYXRJZkFic2VudFB1dCEoJ1VybCcpIHsKCQkJCXNlbGYuZGVyaXZlUGFja2FnZVVybAoJCQl9LAoJCQknJwoJCSkKCX0=",
  function (_self) {
    return _Package_5(
      _atIfAbsentPutInPlace_3(_self, "Category", function () {
        return _categoryOf_3(
          _categoryDictionary_1(_system),
          "type",
          _at_2(_self, "Name"),
        );
      }),
      _at_2(_self, "Name"),
      _atIfAbsent_3(_self, "Requires", function () {
        return [];
      }),
      _atIfAbsentPutInPlace_3(_self, "Url", function () {
        return _derivePackageUrl_1(_self);
      }),
      "",
    );
  },
], [
  ["derivePackageUrl"],
  ["self"],
  "eyA6c2VsZiB8CgkJWwoJCQlzZWxmWydDYXRlZ29yeSddLAoJCQknLycsCgkJCXNlbGZbJ05hbWUnXSwKCQkJJy5zbCcKCQldLnN0cmluZ0NhdGVuYXRlCgl9",
  function (_self) {
    return _stringCatenate_1([
      _at_2(_self, "Category"),
      "/",
      _at_2(_self, "Name"),
      ".sl",
    ]);
  },
]]);
_declareMethodList_3(["String"], "Package", [[
  ["Package"],
  ["self", "name", "requires", "url", "text"],
  "eyA6c2VsZiA6bmFtZSA6cmVxdWlyZXMgOnVybCA6dGV4dCB8CgkJPHByaW1pdGl2ZToKCQljb25zdCBwMSA9IF9zZWxmOwoJCWNvbnN0IHAyID0gX25hbWU7CgkJY29uc3QgcDMgPSBfcmVxdWlyZXM7CgkJY29uc3QgcDQgPSBfdXJsOwoJCWNvbnN0IHA1ID0gX3RleHQ7CgkJcmV0dXJuIG5ldyBzbC5QYWNrYWdlKHAxLCBwMiwgcDMsIHA0LCBwNSk7CgkJPgoJfQ==",
  function (_self, _name, _requires, _url, _text) {
    const p1 = _self;
    const p2 = _name;
    const p3 = _requires;
    const p4 = _url;
    const p5 = _text;
    return new sl.Package(p1, p2, p3, p4, p5);
  },
], [
  ["isQualifiedPackageName"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pbmNsdWRlc1N1YnN0cmluZygnLScpCgl9",
  function (_self) {
    return _includesSubstring_2(_self, "-");
  },
], [
  ["parsePackageHeader"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGZpZWxkcyA9IHNlbGYuZmlyc3RQbGlDb21tZW50LnNwbGl0T24oJywnKTsKCQlmaWVsZHMuY29sbGVjdENhdGVuYXRlIHsgOmVhY2ggfAoJCQlsZXQgW2tleSwgdmFsdWVdID0gZWFjaC53aXRoQmxhbmtzVHJpbW1lZC5zcGxpdE9uKCc6ICcpOwoJCQlrZXkuY2FzZU9mKFsKCQkJCSdQYWNrYWdlJyAtPiB7CgkJCQkJbGV0IFtjYXRlZ29yeSwgbmFtZV0gPSB2YWx1ZS53aXRoQmxhbmtzVHJpbW1lZC5wYXJzZVF1YWxpZmllZFBhY2thZ2VOYW1lOwoJCQkJCVsnQ2F0ZWdvcnknIC0+IGNhdGVnb3J5LCAnTmFtZScgLT4gbmFtZV0KCQkJCX0sCgkJCQknUmVxdWlyZXMnIC0+IHsKCQkJCQlba2V5IC0+IHZhbHVlLndpdGhCbGFua3NUcmltbWVkLndvcmRzXQoJCQkJfQoJCQldKSB7CgkJCQlzZWxmLmVycm9yKCdwYXJzZVBhY2thZ2VIZWFkZXI6IHVua25vd24gZmllbGQnLCBba2V5XSkKCQkJfQoJCX0uUmVjb3JkCgl9",
  function (_self) {
    let _fields = _splitOn_2(_firstPliComment_1(_self), ",");
    return _Record_1(_collectCatenate_2(_fields, function (_each) {
      let __SplVar1 = _assertIsOfSize_2(
        _splitOn_2(_withBlanksTrimmed_1(_each), ": "),
        2n,
      );
      let _key = _at_2(__SplVar1, 1n);
      let _value = _at_2(__SplVar1, 2n);
      return _caseOf_3(_key, [
        _hyphenMinusGreaterThanSign_2("Package", function () {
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
        }),
        _hyphenMinusGreaterThanSign_2("Requires", function () {
          return [
            _hyphenMinusGreaterThanSign_2(
              _key,
              _words_1(_withBlanksTrimmed_1(_value)),
            ),
          ];
        }),
      ], function () {
        return _error_3(_self, "parsePackageHeader: unknown field", [_key]);
      });
    }));
  },
], [
  ["parseQualifiedPackageName"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IFtjYXRlZ29yeSwgbmFtZV0gPSBzZWxmLnNwbGl0T24oJy0nKTsKCQlbY2F0ZWdvcnksIG5hbWVdCgl9",
  function (_self) {
    let __SplVar3 = _assertIsOfSize_2(_splitOn_2(_self, "-"), 2n);
    let _category = _at_2(__SplVar3, 1n);
    let _name = _at_2(__SplVar3, 2n);
    return [_category, _name];
  },
]]);
_declareMethodList_3(["List"], "Package", [[
  ["loadPackages"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5kbyB7IDplYWNoIHwKCQkJZWFjaC5pc0xvYWRlZC5pZlRydWUgewoJCQkJc2VsZi5lcnJvcignbG9hZFBhY2thZ2VzOiBwYWNrYWdlIGxvYWRlZCcsIFtlYWNoLm5hbWVdKQoJCQl9CgkJfTsKCQlzZWxmLmNvbGxlY3QobmFtZS8xKS5sb2FkUGFja2FnZVNlcXVlbmNlCgl9",
  function (_self) {
    _do_2(_self, function (_each) {
      return _ifTrue_2(_isLoaded_1(_each), function () {
        return _error_3(_self, "loadPackages: package loaded", [
          _name_1(_each),
        ]);
      });
    });
    return _loadPackageSequence_1(_collect_2(_self, _name_1));
  },
]]);
_declareMethodList_3(["System"], "Package", [[
  ["availablePackages"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pbmRleGVkUGFja2FnZXMuZGlmZmVyZW5jZShzZWxmLmxvYWRlZFBhY2thZ2VzKQoJfQ==",
  function (_self) {
    return _difference_2(_indexedPackages_1(_self), _loadedPackages_1(_self));
  },
], [
  ["includesPackage"],
  ["self", "name"],
  "eyA6c2VsZiA6bmFtZSB8CgkJc2VsZi5wYWNrYWdlRGljdGlvbmFyeS5pbmNsdWRlc0luZGV4KG5hbWUpCgl9",
  function (_self, _name) {
    return _includesIndex_2(_packageDictionary_1(_self), _name);
  },
], [
  ["indexedPackages"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5wYWNrYWdlRGljdGlvbmFyeS52YWx1ZXMKCX0=",
  function (_self) {
    return _values_1(_packageDictionary_1(_self));
  },
], [
  ["loadPackage"],
  ["self", "package"],
  "eyA6c2VsZiA6cGFja2FnZSB8CgkJWwoJCQlwYWNrYWdlLmNhdGVnb3Jpc2VkTmFtZQoJCV0ubG9hZExvY2FsUGFja2FnZVNlcXVlbmNlCgl9",
  function (_self, _package) {
    return _loadLocalPackageSequence_1([_categorisedName_1(_package)]);
  },
], [
  ["loadedPackages"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5wYWNrYWdlRGljdGlvbmFyeS52YWx1ZXMuc2VsZWN0KGlzTG9hZGVkLzEpCgl9",
  function (_self) {
    return _select_2(_values_1(_packageDictionary_1(_self)), _isLoaded_1);
  },
], [
  ["package"],
  ["self", "name"],
  "eyA6c2VsZiA6bmFtZSB8CgkJbmFtZS5pc1F1YWxpZmllZFBhY2thZ2VOYW1lLmlmIHsKCQkJbGV0IFtjYXRlZ29yeU5hbWUsIHBhY2thZ2VOYW1lXSA9IG5hbWUucGFyc2VRdWFsaWZpZWRQYWNrYWdlTmFtZTsKCQkJbGV0IHBhY2thZ2UgPSBzZWxmLnBhY2thZ2VEaWN0aW9uYXJ5W3BhY2thZ2VOYW1lXTsKCQkJKGNhdGVnb3J5TmFtZSA9IHBhY2thZ2UuY2F0ZWdvcnkgJiB7CgkJCQlzZWxmLmluY2x1ZGVzUGFja2FnZShwYWNrYWdlTmFtZSkKCQkJfSkuaWYgewoJCQkJcGFja2FnZQoJCQl9IHsKCQkJCXNlbGYuZXJyb3IoJ3BhY2thZ2U6IGNhdGVnb3J5IG5hbWUgbWlzbWF0Y2ggb3IgcGFja2FnZSBub3QgcmVnaXN0ZXJlZCcsIFtuYW1lXSkKCQkJfQoJCX0gewoJCQlzZWxmLmluY2x1ZGVzUGFja2FnZShuYW1lKS5pZiB7CgkJCQlzZWxmLnBhY2thZ2VEaWN0aW9uYXJ5W25hbWVdCgkJCX0gewoJCQkJc2VsZi5lcnJvcigncGFja2FnZTogcGFja2FnZSBub3QgcmVnaXN0ZXJlZCcsIFtuYW1lXSkKCQkJfQoJCX0KCX0=",
  function (_self, _name) {
    return _if_3(_isQualifiedPackageName_1(_name), function () {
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
          function () {
            return _includesPackage_2(_self, _packageName);
          },
        ),
        function () {
          return _package;
        },
        function () {
          return _error_3(
            _self,
            "package: category name mismatch or package not registered",
            [_name],
          );
        },
      );
    }, function () {
      return _if_3(_includesPackage_2(_self, _name), function () {
        return _at_2(_packageDictionary_1(_self), _name);
      }, function () {
        return _error_3(_self, "package: package not registered", [_name]);
      });
    });
  },
], [
  ["registerPackage"],
  ["self", "package"],
  "eyA6c2VsZiA6cGFja2FnZSB8CgkJc2VsZi5wYWNrYWdlRGljdGlvbmFyeS5pbmNsdWRlc0luZGV4KHBhY2thZ2UubmFtZSkuaWYgewoJCQlzZWxmLmVycm9yKCdyZWdpc3RlclBhY2thZ2U6IHBhY2thZ2UgZXhpc3RzJywgW3BhY2thZ2UubmFtZV0pCgkJfSB7CgkJCXNlbGYucGFja2FnZURpY3Rpb25hcnlbcGFja2FnZS5uYW1lXSA6PSBwYWNrYWdlCgkJfQoJfQ==",
  function (_self, _package) {
    return _if_3(
      _includesIndex_2(_packageDictionary_1(_self), _name_1(_package)),
      function () {
        return _error_3(_self, "registerPackage: package exists", [
          _name_1(_package),
        ]);
      },
      function () {
        return _putInPlace_3(
          _packageDictionary_1(_self),
          _name_1(_package),
          _package,
        );
      },
    );
  },
]]);
