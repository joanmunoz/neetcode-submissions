class Solution:
    def groupAnagrams(self, strs: List[str]) -> List[List[str]]:
        hashes = {}
        result = []

        for element in strs:
            value = ''.join(sorted(element))

            if value not in hashes:
                hashes[value] = [element]
            else:
                hashes[value].append(element)
            
        for key in hashes:
            result.append(hashes[key])

        return result
