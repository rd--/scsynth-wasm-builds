_declareMethodList_3(["System"], "FileSystem", [[
  ["directoryExists"],
  ["self", "aString"],
  "eyA6c2VsZiA6YVN0cmluZyB8CgkJewoJCQlzZWxmLmZpbGVJbmZvcm1hdGlvbihhU3RyaW5nKS5hdCgnaXNEaXJlY3RvcnknKQoJCX0uaWZFcnJvciB7IDp1bnVzZWRFcnJvciB8CgkJCWZhbHNlCgkJfQoJfQ==",
  function (_self, _aString) {
    return _ifError_2(function () {
      return _at_2(_fileInformation_2(_self, _aString), "isDirectory");
    }, function (_unusedError) {
      return false;
    });
  },
], [
  ["fileExists"],
  ["self", "aString"],
  "eyA6c2VsZiA6YVN0cmluZyB8CgkJewoJCQlzZWxmLmZpbGVJbmZvcm1hdGlvbihhU3RyaW5nKS5hdCgnaXNGaWxlJykKCQl9LmlmRXJyb3IgeyA6dW51c2VkRXJyb3IgfAoJCQlmYWxzZQoJCX0KCX0=",
  function (_self, _aString) {
    return _ifError_2(function () {
      return _at_2(_fileInformation_2(_self, _aString), "isFile");
    }, function (_unusedError) {
      return false;
    });
  },
], [
  ["fileInformation"],
  ["unused", "aString"],
  "eyA6dW51c2VkIDphU3RyaW5nIHwKCQk8cHJpbWl0aXZlOgkvKiAoU3lzdGVtLCBTdHJpbmcpIC0+IFJlY29yZCAqLwoJCWNvbnN0IHAyID0gX2FTdHJpbmc7CgkJcmV0dXJuIGhvc3QuZmlsZUluZm9ybWF0aW9uU3luYyhwMik7CgkJPgoJfQ==",
  function (_unused, _aString) {
    const p2 = _aString;
    return host.fileInformationSync(p2);
  },
], [
  ["makeDirectory"],
  ["unused", "fileName", "allowRecursive", "fileMode"],
  "eyA6dW51c2VkIDpmaWxlTmFtZSA6YWxsb3dSZWN1cnNpdmUgOmZpbGVNb2RlIHwKCQk8cHJpbWl0aXZlOgoJCWNvbnN0IHAyID0gX2ZpbGVOYW1lOwoJCWNvbnN0IHAzID0gX2FsbG93UmVjdXJzaXZlOwoJCWNvbnN0IHA0ID0gX2ZpbGVNb2RlOwoJCWhvc3QubWFrZURpcmVjdG9yeVN5bmMocDIsIHAzLCBwNCk7CgkJPgoJCW5pbAoJfQ==",
  function (_unused, _fileName, _allowRecursive, _fileMode) {
    const p2 = _fileName;
    const p3 = _allowRecursive;
    const p4 = _fileMode;
    host.makeDirectorySync(p2, p3, p4);
    return null;
  },
], [
  ["modificationTime"],
  ["unused", "fileName"],
  "eyA6dW51c2VkIDpmaWxlTmFtZSB8CgkJPHByaW1pdGl2ZToJLyogKFN5c3RlbSwgU3RyaW5nKSAtPiBGbG9hdCAqLwoJCWNvbnN0IHAyID0gX2ZpbGVOYW1lOwoJCXJldHVybiBob3N0Lm1vZGlmaWNhdGlvblRpbWVTeW5jKHAyKTsKCQk+Cgl9",
  function (_unused, _fileName) {
    const p2 = _fileName;
    return host.modificationTimeSync(p2);
  },
], [
  ["readBinaryFile"],
  ["unused", "fileName"],
  "eyA6dW51c2VkIDpmaWxlTmFtZSB8CgkJPHByaW1pdGl2ZToJLyogKFN5c3RlbSwgU3RyaW5nKSAtPiBCeXRlQXJyYXkgKi8KCQljb25zdCBwMiA9IF9maWxlTmFtZTsKCQlyZXR1cm4gaG9zdC5yZWFkQmluYXJ5RmlsZVN5bmMocDIpOwoJCT4KCX0=",
  function (_unused, _fileName) {
    const p2 = _fileName;
    return host.readBinaryFileSync(p2);
  },
], [
  ["readDirectory"],
  ["unused", "fileName"],
  "eyA6dW51c2VkIDpmaWxlTmFtZSB8CgkJPHByaW1pdGl2ZToJLyogKFN5c3RlbSwgU3RyaW5nKSAtPiBSZWNvcmRbXSAqLwoJCWNvbnN0IHAyID0gX2ZpbGVOYW1lOwoJCXJldHVybiBob3N0LnJlYWREaXJlY3RvcnlTeW5jKHAyKTsKCQk+Cgl9",
  function (_unused, _fileName) {
    const p2 = _fileName;
    return host.readDirectorySync(p2);
  },
], [
  ["readDirectoryAsync"],
  ["unused", "fileName"],
  "eyA6dW51c2VkIDpmaWxlTmFtZSB8CgkJPHByaW1pdGl2ZToJLyogKFN5c3RlbSwgU3RyaW5nKSAtPiBQcm9taXNlICovCgkJY29uc3QgcDIgPSBfZmlsZU5hbWU7CgkJcmV0dXJuIGhvc3QucmVhZERpcmVjdG9yeUFzeW5jKHAyKTsKCQk+Cgl9",
  function (_unused, _fileName) {
    const p2 = _fileName;
    return host.readDirectoryAsync(p2);
  },
], [
  ["readDirectoryFileNames"],
  ["self", "aString"],
  "eyA6c2VsZiA6YVN0cmluZyB8CgkJc2VsZi5yZWFkRGlyZWN0b3J5KGFTdHJpbmcpLnNlbGVjdCB7IDplYWNoIHwKCQkJZWFjaFsnaXNGaWxlJ10KCQl9LmNvbGxlY3QgeyA6ZWFjaCB8CgkJCVthU3RyaW5nLCBlYWNoWyduYW1lJ11dLnBhdGhKb2luCgkJfQoJfQ==",
  function (_self, _aString) {
    return _collect_2(
      _select_2(_readDirectory_2(_self, _aString), function (_each) {
        return _at_2(_each, "isFile");
      }),
      function (_each) {
        return _pathJoin_1([_aString, _at_2(_each, "name")]);
      },
    );
  },
], [
  ["readDirectoryFileNamesAsync"],
  ["self", "aString"],
  "eyA6c2VsZiA6YVN0cmluZyB8CgkJc2VsZi5yZWFkRGlyZWN0b3J5QXN5bmMoYVN0cmluZykudGhlbiB7IDplbnRyaWVzIHwKCQkJZW50cmllcy5zZWxlY3QgeyA6ZWFjaCB8CgkJCQllYWNoWydpc0ZpbGUnXQoJCQl9LmNvbGxlY3QgeyA6ZWFjaCB8CgkJCQlbYVN0cmluZywgZWFjaFsnbmFtZSddXS5wYXRoSm9pbgoJCQl9CgkJfQoJfQ==",
  function (_self, _aString) {
    return _then_2(_readDirectoryAsync_2(_self, _aString), function (_entries) {
      return _collect_2(
        _select_2(_entries, function (_each) {
          return _at_2(_each, "isFile");
        }),
        function (_each) {
          return _pathJoin_1([_aString, _at_2(_each, "name")]);
        },
      );
    });
  },
], [
  ["readTextFile"],
  ["unused", "fileName"],
  "eyA6dW51c2VkIDpmaWxlTmFtZSB8CgkJPHByaW1pdGl2ZToJLyogKFN5c3RlbSwgU3RyaW5nKSAtPiBTdHJpbmcgKi8KCQljb25zdCBwMiA9IF9maWxlTmFtZTsKCQlyZXR1cm4gaG9zdC5yZWFkVGV4dEZpbGVTeW5jKHAyKTsKCQk+Cgl9",
  function (_unused, _fileName) {
    const p2 = _fileName;
    return host.readTextFileSync(p2);
  },
], [
  ["readTextFileList"],
  ["unused", "aList"],
  "eyA6dW51c2VkIDphTGlzdCB8CgkJPHByaW1pdGl2ZToJLyogKFN5c3RlbSwgU3RyaW5nKSAtPiBTdHJpbmdbXSAqLwoJCWNvbnN0IHAyID0gX2FMaXN0OwoJCXJldHVybiBob3N0LnJlYWRUZXh0RmlsZUFycmF5U3luYyhwMik7CgkJPgoJfQ==",
  function (_unused, _aList) {
    const p2 = _aList;
    return host.readTextFileArraySync(p2);
  },
], [
  ["removeDirectory"],
  ["unused", "fileName", "recursive"],
  "eyA6dW51c2VkIDpmaWxlTmFtZSA6cmVjdXJzaXZlIHwKCQk8cHJpbWl0aXZlOgoJCWNvbnN0IHAyID0gX2ZpbGVOYW1lOwoJCWNvbnN0IHAzID0gX3JlY3Vyc2l2ZTsKCQlob3N0LnJlbW92ZURpcmVjdG9yeVN5bmMocDIsIHAzKTsKCQk+CgkJbmlsCgl9",
  function (_unused, _fileName, _recursive) {
    const p2 = _fileName;
    const p3 = _recursive;
    host.removeDirectorySync(p2, p3);
    return null;
  },
], [
  ["removeFile"],
  ["unused", "fileName"],
  "eyA6dW51c2VkIDpmaWxlTmFtZSB8CgkJPHByaW1pdGl2ZToKCQljb25zdCBwMiA9IF9maWxlTmFtZTsKCQlob3N0LnJlbW92ZUZpbGVTeW5jKHAyKTsKCQk+CgkJbmlsCgl9",
  function (_unused, _fileName) {
    const p2 = _fileName;
    host.removeFileSync(p2);
    return null;
  },
], [
  ["temporaryFileName"],
  ["unused", "prefix", "suffix"],
  "eyA6dW51c2VkIDpwcmVmaXggOnN1ZmZpeCB8CgkJPHByaW1pdGl2ZToJLyogKFN5c3RlbSwgU3RyaW5nKSAtPiBTdHJpbmcgKi8KCQljb25zdCBwMiA9IF9wcmVmaXg7CgkJY29uc3QgcDMgPSBfc3VmZml4OwoJCXJldHVybiBob3N0Lm1ha2VUZW1wb3JhcnlGaWxlU3luYyhwMiwgcDMpOwoJCT4KCX0=",
  function (_unused, _prefix, _suffix) {
    const p2 = _prefix;
    const p3 = _suffix;
    return host.makeTemporaryFileSync(p2, p3);
  },
], [
  ["writeBinaryFile"],
  ["unused", "fileName", "aByteArray"],
  "eyA6dW51c2VkIDpmaWxlTmFtZSA6YUJ5dGVBcnJheSB8CgkJPHByaW1pdGl2ZToKCQljb25zdCBwMiA9IF9maWxlTmFtZTsKCQljb25zdCBwMyA9IF9hQnl0ZUFycmF5OwoJCWhvc3Qud3JpdGVCaW5hcnlGaWxlU3luYyhwMiwgcDMpOwoJCT4KCQluaWwKCX0=",
  function (_unused, _fileName, _aByteArray) {
    const p2 = _fileName;
    const p3 = _aByteArray;
    host.writeBinaryFileSync(p2, p3);
    return null;
  },
], [
  ["writeTextFile"],
  ["unused", "fileName", "aString"],
  "eyA6dW51c2VkIDpmaWxlTmFtZSA6YVN0cmluZyB8CgkJPHByaW1pdGl2ZToKCQljb25zdCBwMiA9IF9maWxlTmFtZTsKCQljb25zdCBwMyA9IF9hU3RyaW5nOwoJCWhvc3Qud3JpdGVUZXh0RmlsZVN5bmMocDIsIHAzKTsKCQk+CgkJbmlsCgl9",
  function (_unused, _fileName, _aString) {
    const p2 = _fileName;
    const p3 = _aString;
    host.writeTextFileSync(p2, p3);
    return null;
  },
]]);
