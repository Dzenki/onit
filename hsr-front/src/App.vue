<script setup>
import { ref, reactive, onMounted } from 'vue'
import axios from 'axios'

const API = '/api/characters'

// Реактивные данные
const characters = ref([])
const editId = ref(null)

const form = reactive({
    name: '',
    path: 'Destruction',
    element: 'Physical',
    rarity: 4,
})

const paths = [
    'Destruction',
    'Hunt',
    'Erudition',
    'Harmony',
    'Nihility',
    'Preservation',
    'Abundance',
    'Elation',
    'Remembrance',
]

const elements = ['Physical', 'Fire', 'Ice', 'Lightning', 'Wind', 'Quantum', 'Imaginary']

// Методы
const fetchCharacters = async () => {
    const res = await axios.get(API)
    characters.value = res.data
}

const saveCharacter = async () => {
    if (editId.value) {
        await axios.put(`${API}/${editId.value}`, form)
        cancelEdit()
    } else {
        await axios.post(API, form)
    }
    resetForm()
    fetchCharacters()
}

const editCharacter = (char) => {
    editId.value = char.id
    form.name = char.name
    form.path = char.path
    form.element = char.element
    form.rarity = char.rarity
}

const deleteCharacter = async (id) => {
    if (confirm('Удалить персонажа?')) {
        await axios.delete(`${API}/${id}`)
        fetchCharacters()
    }
}

const cancelEdit = () => {
    editId.value = null
    resetForm()
}

const resetForm = () => {
    form.name = ''
    form.path = 'Destruction'
    form.element = 'Physical'
    form.rarity = 4
}

// Жизненный цикл
onMounted(() => {
    fetchCharacters()
})
</script>

<template>
    <div class="container">
        <h1>🌌 Honkai: Star Rail — Управление персонажами</h1>

        <!-- Форма добавления / редактирования -->
        <div class="form">
        <input v-model="form.name" placeholder="Имя" :style="{borderRadius: '6px'}"/>
        <select v-model="form.path"  :style="{borderRadius: '6px'}">
            <option v-for="p in paths" :key="p" >{{ p }}</option>
        </select>
        <select v-model="form.element"  :style="{borderRadius: '6px'}">
            <option v-for="e in elements" :key="e">{{ e }}</option>
        </select>
        <select v-model="form.rarity"  :style="{borderRadius: '6px'}">
            <option>4</option>
            <option>5</option>
        </select>
        <button @click="saveCharacter">{{ editId ? 'Обновить' : 'Добавить' }}</button>
        <button v-if="editId" @click="cancelEdit">Отмена</button>
        </div>

        <!-- Таблица персонажей -->
        <table>
        <thead>
            <tr>
            <th>ID</th>
            <th>Имя</th>
            <th>Путь</th>
            <th>Элемент</th>
            <th>Редкость</th>
            <th>Действия</th>
            </tr>
        </thead>
        <tbody>
            <tr v-for="char in characters" :key="char.id">
            <td>{{ char.id }}</td>
            <td>{{ char.name }}</td>
            <td>{{ char.path }}</td>
            <td>{{ char.element }}</td>
            <td>{{ char.rarity }}★</td>
            <td :style="{
                    display: 'flex',
                    flexDirection: 'row',
                    gap: '8px'
                }"
            >
                <button @click="editCharacter(char)">✏️</button>
                <button @click="deleteCharacter(char.id)">🗑️</button>
            </td>
            </tr>
        </tbody>
        </table>
    </div>
</template>

<style>
.container {
    max-width: 1000px;
    margin: auto;
    padding: 20px;
    font-family: system-ui;
}
table {
    width: 100%;
    border-collapse: collapse;
    margin-top: 20px;
    border: 3px solid #1e2a3a;
}
th,
td {
    border: 1px solid #1e2a3a;
    padding: 8px;
    text-align: left;
}
.form {
    display: flex;
    gap: 10px;
    flex-wrap: wrap;
    margin-bottom: 20px;
}
input,
select,
button {
    padding: 8px;
}
button {
    cursor: pointer;
    background: #1e2a3a;
    color: white;
    border: none;
    border-radius: 6px;
}
button:hover {
    background: #0f1a24;
}
</style>
