_declareType_6("HelpProgram", false, "HelpProgram", ["@Object"], [
  "topic",
  "language",
  "commentary",
  "annotations",
  "programText",
], "String");
_declareMethodList_3(["HelpProgram"], "HelpProgram", [[
  ["annotation"],
  ["self", "key"],
  "eyA6c2VsZiA6a2V5IHwKCQlzZWxmLmFubm90YXRpb25zLmF0KGtleSkKCX0=",
  function (_self, _key) {
    return _at_2(_annotations_1(_self), _key);
  },
], [
  ["condensedProgramText"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5wcm9ncmFtVGV4dC5zcGxDb25kZW5zZVByb2dyYW1UZXh0Cgl9",
  function (_self) {
    return _splCondenseProgramText_1(_programText_1(_self));
  },
], [
  ["fencedCodeBlock"],
  ["self"],
  "eyA6c2VsZiB8CgkJWwoJCQknfn5+c3BsJywKCQkJc2VsZi5wcm9ncmFtVGV4dCwKCQkJJ35+ficKCQldLnVubGluZXMKCX0=",
  function (_self) {
    return _unlines_1(["~~~spl", _programText_1(_self), "~~~"]);
  },
], [
  ["hasAnnotation"],
  ["self", "key"],
  "eyA6c2VsZiA6a2V5IHwKCQlzZWxmLmFubm90YXRpb25zLmluY2x1ZGVzS2V5KGtleSkKCX0=",
  function (_self, _key) {
    return _includesKey_2(_annotations_1(_self), _key);
  },
], [
  ["hasAnnotation"],
  ["self", "key", "value"],
  "eyA6c2VsZiA6a2V5IDp2YWx1ZSB8CgkJbGV0IGEgPSBzZWxmLmFubm90YXRpb25zOwoJCWEuaW5jbHVkZXNLZXkoa2V5KSAmIHsKCQkJYS5hdChrZXkpID0gdmFsdWUKCQl9Cgl9",
  function (_self, _key, _value) {
    let _a = _annotations_1(_self);
    return _ampersand_2(_includesKey_2(_a, _key), function () {
      return _equalsSign_2(_at_2(_a, _key), _value);
    });
  },
], [
  ["imageFileName"],
  ["self"],
  "eyA6c2VsZiB8CgkJJyUtJS4lJy5mb3JtYXQoCgkJCVsKCQkJCXNlbGYudG9waWMsCgkJCQlzZWxmLmltYWdlSWRlbnRpZmllciwKCQkJCXNlbGYuaW1hZ2VUeXBlCgkJCV0KCQkpCgl9",
  function (_self) {
    return _format_2("%-%.%", [
      _topic_1(_self),
      _imageIdentifier_1(_self),
      _imageType_1(_self),
    ]);
  },
], [
  ["imageIdentifier"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5hbm5vdGF0aW9uKHNlbGYuaW1hZ2VUeXBlKQoJfQ==",
  function (_self) {
    return _annotation_2(_self, _imageType_1(_self));
  },
], [
  ["imageType"],
  ["self"],
  "eyA6c2VsZiB8CgkJWydwbmcnICdzdmcnXS5kZXRlY3QgeyA6ZWFjaCB8CgkJCXNlbGYuaGFzQW5ub3RhdGlvbihlYWNoKQoJCX0KCX0=",
  function (_self) {
    return _detect_2(["png", "svg"], function (_each) {
      return _hasAnnotation_2(_self, _each);
    });
  },
], [
  ["isDefinitionProgram"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5oYXNBbm5vdGF0aW9uKCdkZWZpbml0aW9uJykKCX0=",
  function (_self) {
    return _hasAnnotation_2(_self, "definition");
  },
], [
  ["isImageProgram"],
  ["self"],
  "eyA6c2VsZiB8CgkJWydwbmcnICdzdmcnXS5hbnlTYXRpc2Z5IHsgOmVhY2ggfAoJCQlzZWxmLmhhc0Fubm90YXRpb24oZWFjaCkKCQl9Cgl9",
  function (_self) {
    return _anySatisfy_2(["png", "svg"], function (_each) {
      return _hasAnnotation_2(_self, _each);
    });
  },
], [
  ["isOeisProgram"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5oYXNBbm5vdGF0aW9uKCdvZWlzJykgJiB7CgkJCXNlbGYuaGFzQW5ub3RhdGlvbigndmFyaWFudCcpLm5vdAoJCX0KCX0=",
  function (_self) {
    return _ampersand_2(_hasAnnotation_2(_self, "oeis"), function () {
      return _not_1(_hasAnnotation_2(_self, "variant"));
    });
  },
], [
  ["markdownImageReference"],
  ["self", "options"],
  "eyA6c2VsZiA6b3B0aW9ucyB8CgkJbGV0IGltYWdlVGl0bGVUZXh0ID0gb3B0aW9uc1snaW1hZ2VQcm9ncmFtVGV4dCddLmlmIHsKCQkJJyAiJSInLmZvcm1hdChbc2VsZi5jb25kZW5zZWRQcm9ncmFtVGV4dF0pCgkJfSB7CgkJCScnCgkJfTsKCQknIVtdKEhlbHAvSW1hZ2UvJSUpJy5mb3JtYXQoCgkJCVsKCQkJCXNlbGYuaW1hZ2VGaWxlTmFtZSwKCQkJCWltYWdlVGl0bGVUZXh0CgkJCV0KCQkpCgl9",
  function (_self, _options) {
    let _imageTitleText = _if_3(
      _at_2(_options, "imageProgramText"),
      function () {
        return _format_2(' "%"', [_condensedProgramText_1(_self)]);
      },
      function () {
        return "";
      },
    );
    return _format_2("![](Help/Image/%%)", [
      _imageFileName_1(_self),
      _imageTitleText,
    ]);
  },
], [
  ["markdownImageReference"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5tYXJrZG93bkltYWdlUmVmZXJlbmNlKAoJCQkoCgkJCQlpbWFnZVByb2dyYW1UZXh0OiBmYWxzZQoJCQkpCgkJKQoJfQ==",
  function (_self) {
    return _markdownImageReference_2(
      _self,
      _Record_1([["imageProgramText", false]]),
    );
  },
], [
  ["markdownText"],
  ["self", "options"],
  "eyA6c2VsZiA6b3B0aW9ucyB8CgkJWwoJCQlzZWxmLmNvbW1lbnRhcnksCgkJCW9wdGlvbnNbJ3Byb2dyYW1UZXh0J10uaWYgewoJCQkJWwoJCQkJCScnLAoJCQkJCXNlbGYuZmVuY2VkQ29kZUJsb2NrCgkJCQldLnVubGluZXMKCQkJfSB7CgkJCQluaWwKCQkJfSwKCQkJc2VsZi5pc0ltYWdlUHJvZ3JhbS5pZiB7CgkJCQlbCgkJCQkJJycsCgkJCQkJc2VsZi5tYXJrZG93bkltYWdlUmVmZXJlbmNlKG9wdGlvbnMpCgkJCQldLnVubGluZXMKCQkJfSB7CgkJCQluaWwKCQkJfQoJCV0uZGVsZXRlTWlzc2luZy51bmxpbmVzCgl9",
  function (_self, _options) {
    return _unlines_1(
      _deleteMissing_1([
        _commentary_1(_self),
        _if_3(_at_2(_options, "programText"), function () {
          return _unlines_1(["", _fencedCodeBlock_1(_self)]);
        }, function () {
          return null;
        }),
        _if_3(_isImageProgram_1(_self), function () {
          return _unlines_1(["", _markdownImageReference_2(_self, _options)]);
        }, function () {
          return null;
        }),
      ]),
    );
  },
], [
  ["markdownText"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5tYXJrZG93blRleHQoCgkJCSgKCQkJCXByb2dyYW1UZXh0OiB0cnVlLAoJCQkJaW1hZ2VQcm9ncmFtVGV4dDogZmFsc2UKCQkJKQoJCSkKCX0=",
  function (_self) {
    return _markdownText_2(
      _self,
      _Record_1([["programText", true], ["imageProgramText", false]]),
    );
  },
], [
  ["oeisIdentifier"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5hbm5vdGF0aW9uKCdvZWlzJykKCX0=",
  function (_self) {
    return _annotation_2(_self, "oeis");
  },
]]);
_declareMethodList_3(["String"], "HelpProgram", [[
  ["HelpProgram"],
  ["topic", "language", "commentary", "annotations", "programText"],
  "eyA6dG9waWMgOmxhbmd1YWdlIDpjb21tZW50YXJ5IDphbm5vdGF0aW9ucyA6cHJvZ3JhbVRleHQgfAoJCXVuY2hlY2tlZEhlbHBQcm9ncmFtKHRvcGljLCBsYW5ndWFnZSwgY29tbWVudGFyeSwgYW5ub3RhdGlvbnMsIHByb2dyYW1UZXh0KQoJfQ==",
  function (_topic, _language, _commentary, _annotations, _programText) {
    return _uncheckedHelpProgram_5(
      _topic,
      _language,
      _commentary,
      _annotations,
      _programText,
    );
  },
]]);
